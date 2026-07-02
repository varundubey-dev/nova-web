import type { SemanticToken, Token } from "@syntax/token";

export interface PlaygroundResponse {
  tokens: Token[];
  semantic: SemanticToken[];
  error: unknown;
}

type MessageHandler = (response: PlaygroundResponse) => void;

export class PlaygroundSocket {
  private socket!: WebSocket;

  private readonly url = `ws://${import.meta.env.VITE_API_URL_WEBSOCKET}/ws/playground`;

  private readonly onMessage: MessageHandler;

  private pendingCode: string | null = null;

  private reconnectTimeout: ReturnType<typeof setTimeout> | null = null;

  private closed = false;

  constructor(onMessage: MessageHandler) {
    this.onMessage = onMessage;
    this.connect();
  }

  private connect() {
    this.socket = new WebSocket(this.url);

    this.socket.onopen = () => {
      if (this.reconnectTimeout) {
        clearTimeout(this.reconnectTimeout);
        this.reconnectTimeout = null;
      }

      if (this.pendingCode === null) return;

      this.socket.send(
        JSON.stringify({
          code: this.pendingCode,
        }),
      );

      this.pendingCode = null;
    };

    this.socket.onmessage = (event) => {
      this.onMessage(JSON.parse(event.data));
    };

    this.socket.onerror = (error) => {
      console.error(error);
    };

    this.socket.onclose = () => {
      if (this.closed) return;

      this.reconnectTimeout = setTimeout(() => {
        this.connect();
      }, 1000);
    };
  }

  send(code: string) {
    // Always remember the latest code.
    this.pendingCode = code;

    if (this.socket.readyState !== WebSocket.OPEN) {
      return;
    }

    this.socket.send(
      JSON.stringify({
        code,
      }),
    );

    this.pendingCode = null;
  }

  close() {
    this.closed = true;

    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
    }

    this.socket.close();
  }
}
