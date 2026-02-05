export type AuthUser = {
  isAuthed: boolean;
  username?: string | null;
};

export type AppState = {
  auth: AuthUser;
};

let state: AppState = {
  auth: {
    isAuthed: false,
    username: undefined,
  },
};

export function getState(): AppState {
  return state;
}
