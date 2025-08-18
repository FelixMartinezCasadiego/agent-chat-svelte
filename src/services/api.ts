export class ApiService {
  private baseUrl: string;

  constructor(baseUrl = "http://localhost:3001") {
    this.baseUrl = baseUrl;
  }

  async sendMessage(
    message: string,
    language: string,
    context: any[]
  ): Promise<{ response?: string; message?: string }> {
    const response = await fetch(`${this.baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, language, context }),
    });

    if (!response.ok) {
      throw new Error(`Error del servidor: ${response.status}`);
    }

    return await response.json();
  }
}
