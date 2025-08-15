export interface Recognition {
  id: string;
  senderId: string;
  recipientId: string;
  message: string;
  emojis: string[];
  visibility: "PUBLIC" | "PRIVATE" | "ANONYMOUS";
  createdAt: string;
  likes: number;           // ✅ NEW
  keywords: string[];      // ✅ NEW
}

export const recognitions: Recognition[] = [];

