import { notificationService } from "./notificationService";

interface QueuedRecognition {
  recognitionId: string;
  recipientId: string;
  message: string;
  senderName: string;
  createdAt: string;
}

const queue: QueuedRecognition[] = [];

/** Add recognition to the batch queue */
function enqueueRecognition(recognition: QueuedRecognition) {
  queue.push(recognition);
}

/** Flush the queue and send batch notifications */
async function flushQueue() {
  if (queue.length === 0) return;

  // Group by recipient for personalized summaries:
  const grouped: Record<string, QueuedRecognition[]> = {};
  queue.forEach(rec => {
    if (!grouped[rec.recipientId]) grouped[rec.recipientId] = [];
    grouped[rec.recipientId].push(rec);
  });

  for (const recipientId of Object.keys(grouped)) {
    const entries = grouped[recipientId]
      .map(rec => `${rec.senderName}: "${rec.message}"`)
      .join("\n");

    await notificationService.sendSlackNotification(`Batch recognitions:\n${entries}`);
    await notificationService.sendTeamsNotification(`Batch recognitions:\n${entries}`);
  }

  // Clear the queue
  queue.length = 0;
}

export default {
  enqueueRecognition,
  flushQueue
};
