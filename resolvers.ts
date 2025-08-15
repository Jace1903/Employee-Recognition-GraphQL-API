import { users } from "../data/users";
import { teams } from "../data/teams";
import { recognitions } from "../data/recognitions";
import { pubsub, RECOGNITION_RECEIVED } from "../notifications/pubsub";
import { Context } from "../types/context";
import { v4 as uuidv4 } from "uuid";
import { notificationService } from "../notifications/notificationService";
import batchQueue from "../notifications/batchQueue";

const useBatch = process.env.USE_BATCH_DELIVERY === "true";


export const resolvers = {
  User: {
    team: (parent: any) => teams.find(t => t.id === parent.teamId)
  },
  Team: {
    members: (parent: any) => users.filter(u => parent.members.includes(u.id))
  },
  Recognition: {
    sender: (parent: any) => users.find(u => u.id === parent.senderId),
    recipient: (parent: any) => users.find(u => u.id === parent.recipientId)
  },
  Query: {
    me: (_: any, __: any, context: Context) => context.user,
    recognitionsByTeam: (_: any, { teamId }: { teamId: string }) =>
      recognitions.filter(r => {
        const recipient = users.find(u => u.id === r.recipientId);
        return recipient?.teamId === teamId;
      }),

    analytics: (_: any, { teamId }: { teamId?: string }, context: Context) => {
      if (!context.user) throw new Error("Not authenticated");

      const filtered = teamId
        ? recognitions.filter(r => {
            const recipient = users.find(u => u.id === r.recipientId);
            return recipient?.teamId === teamId;
          })
        : recognitions;

      const keywordMap: Record<string, number> = {};
      let totalLikes = 0;

      filtered.forEach(rec => {
        rec.keywords.forEach(kw => {
          keywordMap[kw] = (keywordMap[kw] || 0) + 1;
        });
        totalLikes += rec.likes;
      });

      const keywordCounts = Object.entries(keywordMap).map(([keyword, count]) => ({ keyword, count }));
      const engagementLevel = filtered.length ? totalLikes / filtered.length : 0;

      return {
        teamRecognitions: filtered.length,
        keywordCounts,
        engagementLevel
      };
    }
  },
Mutation: {
    sendRecognition: async (
      _: any,
      { recipientId, message, emojis, visibility, keywords }: any,
      context: Context
    ) => {
      if (!context.user) throw new Error("Not authenticated");

      const recognition = {
        id: uuidv4(),
        senderId: context.user.id,
        recipientId,
        message,
        emojis,
        visibility,
        createdAt: new Date().toISOString(),
        likes: 0,
        keywords
      };
      recognitions.push(recognition);

      if (useBatch) {
        // Store it in batch queue
        batchQueue.enqueueRecognition({
          recognitionId: recognition.id,
          recipientId,
          message,
          senderName: context.user.fullName,
          createdAt: recognition.createdAt
        });
      } else {
        // Real-time subscription
        await pubsub.publish(RECOGNITION_RECEIVED, { recognitionReceived: recognition });

        // Instant Slack / Teams notifications
        notificationService.sendSlackNotification(
          `🎉 ${context.user.fullName} recognized ${users.find(u => u.id === recipientId)?.fullName}: "${message}"`
        );
        notificationService.sendTeamsNotification(
          `👏 You have a new recognition from ${context.user.fullName}: "${message}"`
        );
      }

      return recognition;
    },

    // likeRecognition unchanged...
  }
};