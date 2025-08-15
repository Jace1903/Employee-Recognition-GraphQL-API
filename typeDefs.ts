import { gql } from "apollo-server";

export const typeDefs = gql`
  enum Role {
    EMPLOYEE
    MANAGER
    HR
    ADMIN
  }

  enum RecognitionVisibility {
    PUBLIC
    PRIVATE
    ANONYMOUS
  }

  type User {
    id: ID!
    fullName: String!
    email: String!
    role: Role!
    team: Team
  }

  type Team {
    id: ID!
    name: String!
    members: [User!]!
  }

  type Recognition {
    id: ID!
    sender: User
    recipient: User!
    message: String!
    emojis: [String!]!
    visibility: RecognitionVisibility!
    createdAt: String!
    likes: Int!               # ✅ NEW
    keywords: [String!]!      # ✅ NEW
  }

  type KeywordCount {
    keyword: String!
    count: Int!
  }

  type Analytics {
    teamRecognitions: Int!
    keywordCounts: [KeywordCount!]!
    engagementLevel: Float!
  }

  type Query {
    me: User
    recognitionsByTeam(teamId: ID!): [Recognition!]!
    analytics(teamId: ID): Analytics!    # ✅ NEW
  }

  type Mutation {
    sendRecognition(
      recipientId: ID!
      message: String!
      emojis: [String!]!
      visibility: RecognitionVisibility!
      keywords: [String!]!                # ✅ NEW
    ): Recognition!

    likeRecognition(recognitionId: ID!): Recognition!   # ✅ NEW
  }

  type Subscription {
    recognitionReceived(recipientId: ID!): Recognition!
  }
`;
