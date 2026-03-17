const USER_KEY = 'popx_user';
const SESSION_KEY = 'popx_session';

export function setStoredUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function setSession(isLoggedIn) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(Boolean(isLoggedIn)));
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  return raw ? JSON.parse(raw) : false;
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
