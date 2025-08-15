import { ApolloServer } from "apollo-server";
import { typeDefs } from "./schema/typeDefs";
import { resolvers } from "./schema/resolvers";
import { getUserFromAuthHeader } from "./auth/auth";
import batchQueue from "./notifications/batchQueue";

async function startServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => {
      const user = getUserFromAuthHeader(req.headers.authorization);
      return { user };
    }
  });

  if (process.env.USE_BATCH_DELIVERY === "true") {
    console.log("📦 Batch delivery mode enabled: sending every 10 minutes");
    setInterval(() => {
      batchQueue.flushQueue();
    }, 10 * 60 * 1000);
  }

  const { url } = await server.listen({ port: 4000 });
  console.log(`🚀 Server ready at ${url}`);
}

startServer();
