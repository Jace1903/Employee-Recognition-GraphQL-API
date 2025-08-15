import fetch from "node-fetch";

// src/notifications/notificationService.ts

export class NotificationService {
  private slackWebhook = process.env.SLACK_WEBHOOK_URL || "";
  private teamsWebhook = process.env.TEAMS_WEBHOOK_URL || "";

  async sendSlackNotification(message: string) {
    if (!this.slackWebhook) {
      console.log(`[Slack MOCK] ${message}`);
      return;
    }
    // dynamic import
    const { default: fetch } = await import("node-fetch");
    await fetch(this.slackWebhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: message }),
    });
  }

  async sendTeamsNotification(message: string) {
    if (!this.teamsWebhook) {
      console.log(`[Teams MOCK] ${message}`);
      return;
    }
    // dynamic import
    const { default: fetch } = await import("node-fetch");
    await fetch(this.teamsWebhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: message }),
    });
  }
}

export const notificationService = new NotificationService();
