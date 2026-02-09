import { getState, setState, type MessageChat } from './store';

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

type UserLogoutMsg = {
  id: string;
  type: 'USER_LOGOUT';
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

type MsgFromUserMsg = {
  id: string;
  type: 'MSG_FROM_USER';
  payload: {
    messages: MessageChat[];
  };
};

type MsgSendMsg = {
  id: string | null;
  type: 'MSG_SEND';
  payload: {
    message: MessageChat;
  };
};

type ComingMsg = UserLoginMsg | UserLogoutMsg | ErrorMsg | MsgFromUserMsg | MsgSendMsg;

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
      const { login, isLogined } = msg.payload.user;

      if (isLogined) {
        const prev = getState();

        setState({
          auth: {
            ...prev.auth,
            isAuthed: true,
            username: login,
            loginError: '',
          },
        });
      }
      return;
    }

    if (msg.type === 'USER_LOGOUT') {
      const { isLogined } = msg.payload.user;

      if (!isLogined) {
        setState({
          auth: {
            isAuthed: false,
            username: undefined,
            password: undefined,
            loginError: '',
          },
        });
      }
      return;
    }

    if (msg.type === 'ERROR') {
      const prev = getState();
      setState({
        auth: {
          ...prev.auth,
          isAuthed: prev.auth.isAuthed,
          loginError: msg.payload.error,
        },
      });
      return;
    }

    if (msg.type === 'MSG_FROM_USER') {
      const prev = getState();
      const selectedUser = prev.chat.selectedUser;
      if (!selectedUser) return;

      setState({
        chat: {
          ...prev.chat,
          messageByUser: {
            ...prev.chat.messageByUser,
            [selectedUser]: msg.payload.messages,
          },
        },
      });
      return;
    }

    if (msg.type === 'MSG_SEND') {
      const message = msg.payload.message;
      const prev = getState();
      const currentUser = prev.auth.username;
      if (!currentUser) return;

      const dialogUser = message.from === currentUser ? message.to : message.from;
      const previousMessages = prev.chat.messageByUser[dialogUser] ?? [];

      setState({
        chat: {
          ...prev.chat,
          messageByUser: {
            ...prev.chat.messageByUser,
            [dialogUser]: [...previousMessages, message],
          },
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
