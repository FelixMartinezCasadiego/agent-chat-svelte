export class ClipboardService {
  static async copyToClipboard(text: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(text);
    } catch (err) {
      console.error("Error al copiar al portapapeles", err);
    }
  }
}
