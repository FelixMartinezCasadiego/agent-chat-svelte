export type MessageType = "user" | "agent" | "error";

export interface Message {
  id: number;
  type: MessageType;
  content: string;
  language?: string | null;
  timestamp: string;
}

export class MessageService {
  static createMessage(
    content: string,
    type: MessageType = "user",
    language: string | null = null
  ): Message {
    return {
      id: Date.now() + Math.random(),
      type,
      content,
      language,
      timestamp: new Date().toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  }

  static escapeHtml(text: string): string {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
}
