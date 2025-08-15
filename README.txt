Employee Recognition GraphQL API
=================================

A TypeScript + Apollo Server implementation of an Employee Recognition Platform that supports:

- Sending recognitions to team members
- Real-time notifications via GraphQL Subscriptions
- Optional batch notifications every 10 minutes
- Slack & Microsoft Teams webhook integration
- Team-level & keyword-based analytics
- In-memory storage for prototyping

------------------------------------------------------------
PROJECT STRUCTURE
------------------------------------------------------------

src/
├── auth/                  Authentication helper
│   └── auth.ts
├── data/                  Mock in-memory data
│   ├── users.ts
│   ├── teams.ts
│   └── recognitions.ts
├── notifications/         Notification + batch logic
│   ├── batchQueue.ts
│   ├── notificationService.ts
│   └── pubsub.ts
├── schema/                GraphQL schema and resolvers
│   ├── typeDefs.ts
│   └── resolvers.ts
├── types/                 Shared TS types
│   └── context.ts
└── index.ts               App entry point

------------------------------------------------------------
FEATURES
------------------------------------------------------------
1. Send Recognition
2. Like Recognition
3. Team-level and keyword-based Analytics
4. Real-time GraphQL Subscription for recognitions
5. Batch notification mode (aggregated every 10 minutes)
6. Slack / Microsoft Teams integration (webhooks)

------------------------------------------------------------
SETUP
------------------------------------------------------------
1. Clone or copy the project
2. Install dependencies:
   npm install

3. Create a .env file in the root with:
   USE_BATCH_DELIVERY=false
   SLACK_WEBHOOK_URL=https://hooks.slack.com/services/XXX/YYY/ZZZ
   TEAMS_WEBHOOK_URL=https://outlook.office.com/webhook/XXX/YYY/ZZZ

   (Leave URLs blank to use mock console logging for notifications)

------------------------------------------------------------
RUNNING THE SERVER
------------------------------------------------------------

Development mode (auto reload):
   npm run dev

Direct run:
   npx ts-node src/index.ts

On start you should see:
   🚀 Server ready at http://localhost:4000/
   📦 Batch delivery mode enabled: sending every 10 minutes   (if enabled)

------------------------------------------------------------
AUTHENTICATION
------------------------------------------------------------
This mock auth uses the Authorization header with a user ID:
   Authorization: Bearer 1

Where "1" is the ID of an existing mock user in src/data/users.ts.

------------------------------------------------------------
EXAMPLE GRAPHQL OPERATIONS
------------------------------------------------------------

Send Recognition:
-----------------
mutation {
  sendRecognition(
    recipientId: "2",
    message: "Great teamwork!",
    emojis: ["👏"],
    visibility: PUBLIC,
    keywords: ["teamwork", "collaboration"]
  ) {
    id
    message
    likes
    keywords
  }
}

Like a Recognition:
-------------------
mutation {
  likeRecognition(recognitionId: "PUT_RECOGNITION_ID_HERE") {
    id
    likes
  }
}

Analytics:
----------
query {
  analytics(teamId: "1") {
    teamRecognitions
    keywordCounts {
      keyword
      count
    }
    engagementLevel
  }
}

Real-time subscription:
-----------------------
subscription {
  recognitionReceived(recipientId: "2") {
    id
    message
    sender {
      fullName
    }
  }
}

------------------------------------------------------------
BATCH MODE
------------------------------------------------------------

If USE_BATCH_DELIVERY=true:
- Recognitions go into a queue.
- Every 10 minutes, grouped summaries are sent to Slack/Teams.

If USE_BATCH_DELIVERY=false:
- Recognitions are sent instantly to subscribers and Slack/Teams.

------------------------------------------------------------
NOTES
------------------------------------------------------------
- This implementation is in-memory; data is reset on server restart.
- Replace mock data with a database for production use.
- For real Slack/Teams messaging, add valid webhook URLs to .env.

------------------------------------------------------------
LICENSE
------------------------------------------------------------
MIT
