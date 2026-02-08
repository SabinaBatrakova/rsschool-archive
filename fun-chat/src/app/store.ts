export type AuthUser = {
  isAuthed: boolean;
  username?: string;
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
  },
};
//при изменении state
export type StateCallback = (state: AppState) => void;

const callbacks = new Set<StateCallback>();

export function getState(): AppState {
  return state;
}

export function setState(newState: AppState): void {
  console.log('setState:', newState);
  state = newState;
  for (const callback of callbacks) callback(state);
}

export function subscribe(stateCallback: StateCallback): () => void {
  callbacks.add(stateCallback);

  function unsubscribe(): void {
    callbacks.delete(stateCallback);
  }
  return unsubscribe;
}
