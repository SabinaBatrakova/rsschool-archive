export type AuthUser = {
  isAuthed: boolean;
  username?: string;
  password?: string;
  loginPending?: boolean;
  loginError?: string;
};
// состояние приложения
export type AppState = {
  auth: AuthUser;
};

let state: AppState = {
  auth: {
    isAuthed: false,
    username: undefined,
    password: undefined,
    loginError: undefined,
    loginPending: false,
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
