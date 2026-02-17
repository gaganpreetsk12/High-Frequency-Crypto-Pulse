import { AppState, AppStateStatus } from 'react-native';

const WS_URL = 'wss://stream.binance.com:9443/ws';

export class BinanceSocket {
  private ws?: WebSocket;
  private symbols: string[];
  private onMessage: (data: any) => void;

  private retryCount = 0;
  private maxRetries = 5;
  private reconnectTimer?: NodeJS.Timeout;
  private appStateSubscription?: { remove: () => void };

  constructor(symbols: string[], onMessage: (data: any) => void) {
    this.symbols = symbols;
    this.onMessage = onMessage;

    this.connect();
    this.appStateSubscription = AppState.addEventListener(
      'change',
      this.handleAppState,
    );
  }

  private connect() {
    if (this.ws) return;

    this.ws = new WebSocket(WS_URL);

    this.ws.onopen = () => {
      this.retryCount = 0;

      this.ws?.send(
        JSON.stringify({
          method: 'SUBSCRIBE',
          params: this.symbols.map(s => `${s}@ticker`),
          id: 1,
        }),
      );
    };

    this.ws.onmessage = event => {
      this.onMessage(JSON.parse(event.data));
    };

    this.ws.onclose = () => {
      this.ws = undefined;
      this.reconnect();
    };

    this.ws.onerror = () => {
      this.ws?.close();
    };
  }

  private reconnect() {
    if (this.retryCount >= this.maxRetries) return;

    const delay = Math.pow(2, this.retryCount) * 1000;
    this.retryCount++;

    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, delay);
  }

  private handleAppState = (state: AppStateStatus) => {
    if (state === 'background') {
      this.disconnect();
    } else if (state === 'active') {
      this.connect();
    }
  };

  disconnect() {
    this.ws?.close();
    this.ws = undefined;

    clearTimeout(this.reconnectTimer);
    this.appStateSubscription?.remove();
  }
}
