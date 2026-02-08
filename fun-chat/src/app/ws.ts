import { getState, setState } from './store';

let ws: WebSocket | undefined;

type WsRequest<TPayload> = {
  id: string;
  type: string;
  payload: TPayload;
};

type UserLoginMsg = {
  id: string;
  type: 'USER_LOGIN';
  payload: {
    user: {
      login: string;
      isLogined: boolean;
    };
  };
};

type ErrorMsg = {
  id: string | null;
  type: 'ERROR';
  payload: {
    error: string;
  };
};

type ComingMsg = UserLoginMsg | ErrorMsg;

export function connectWS(): WebSocket {
  if (ws && ws.readyState !== WebSocket.CLOSED) {
    return ws;
  }
  ws = new WebSocket('ws://localhost:4000');

  ws.addEventListener('open', () => {
    console.log('CONNECTED');
  });

  ws.addEventListener('close', () => {
    console.log('DISCONNECTED');
  });

  ws.addEventListener('error', () => {
    console.log('ERROR');
  });

  ws.addEventListener('message', (event: MessageEvent) => {
    console.log('MESSAGE', event.data);

    const msg = JSON.parse(event.data) as ComingMsg;

    if (msg.type === 'USER_LOGIN') {
      const login = msg.payload.user.login as string;
      const isLogined = msg.payload.user.isLogined as boolean;

      if (isLogined) {
        setState({
          auth: {
            isAuthed: true,
            username: login,
          },
        });
      }
    }

    if (msg.type === 'ERROR') {
      const errorText = msg.payload.error as string;

      const prev = getState();
      setState({
        auth: {
          ...prev.auth,
          isAuthed: false,
          loginError: errorText,
          loginPending: false,
        },
      });
    }
  });

  return ws;
}

function generateID(): string {
  return crypto.randomUUID();
}

export function sendWS<TPayload>(type: string, payload: TPayload): string {
  if (!ws) return '';

  const message: WsRequest<TPayload> = {
    id: generateID(),
    type,
    payload,
  };

  const data = JSON.stringify(message);

  if (ws.readyState === WebSocket.OPEN) {
    ws.send(data);
    return message.id;
  }
  ws.addEventListener(
    'open',
    () => {
      ws?.send(data);
    },
    { once: true },
  );
  return message.id;
}

export function disconnectWS(): void {
  ws?.close();
  ws = undefined;
}

/*
type WsMessage = {
  type: string;
  payload?: unknown;
};

export function sendWS(message: WsMessage): void {
  if (!ws) return;

  const data = JSON.stringify(message);

  if (ws.readyState === WebSocket.OPEN) {
    ws.send(data);
    return;
  }

  ws.addEventListener(
    'open',
    () => {
      ws?.send(data);
    },
    { once: true },
  );
}*/
