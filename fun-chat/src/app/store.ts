export type AuthUser = {
  isAuthed: boolean;
  username?: string;
  password?: string;
  loginPending?: boolean;
  loginError?: string;
};

export type MessageChat = {
  id: string;
  from: string;
  to: string;
  text: string;
  datetime: number;
};

export type ChatState = {
  selectedUser?: string;
  messageByUser: Record<string, MessageChat[]>;
};

// состояние приложения
export type AppState = {
  auth: AuthUser;
  chat: ChatState;
};

let state: AppState = {
  auth: {
    isAuthed: false,
    username: undefined,
    password: undefined,
    loginError: undefined,
    loginPending: false,
  },
  chat: {
    selectedUser: undefined,
    messageByUser: {},
  },
};

//при изменении state
export type StateCallback = (state: AppState) => void;

const callbacks = new Set<StateCallback>();

export function getState(): AppState {
  return state;
}

export function setState(partial: Partial<AppState>): void {
  console.log('setState:', partial);
  state = {
    ...state,
    ...partial,
    auth: {
      ...state.auth,
      ...partial.auth,
    },
    chat: {
      ...state.chat,
      ...partial.chat,
    },
  };
  for (const callback of callbacks) callback(state);
}

export function subscribe(stateCallback: StateCallback): () => void {
  callbacks.add(stateCallback);

  function unsubscribe(): void {
    callbacks.delete(stateCallback);
  }
  return unsubscribe;
}
