import { safeParseJson } from './app.js';

const TOKEN_KEY = 'flipplay_jwt';
const USER_KEY = 'flipplay_user';

export function getToken() {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

export function getStoredUser() {
  try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); } catch { return null; }
}

export function saveSession(token, user) {
  try {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch { /* Storage unavailable: the API remains usable for this page. */ }
}

export function clearSession() {
  try { localStorage.removeItem(TOKEN_KEY); localStorage.removeItem(USER_KEY); } catch { /* Ignore storage errors. */ }
}

export function validationErrors(error) {
  return error?.payload?.errors || {};
}

export async function apiFetch(url, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set('Accept', 'application/json');
  if (!(options.body instanceof FormData)) headers.set('Content-Type', 'application/json');
  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);

  const response = await fetch(url, { ...options, headers });
  const payload = await safeParseJson(response);
  if (response.status === 401) {
    clearSession();
    if (!location.pathname.startsWith('/login')) {
      location.href = `/login?message=${encodeURIComponent('Sesi berakhir, silakan login lagi')}`;
    }
  }
  if (!response.ok) {
    const error = new Error(payload?.message || `Request gagal (${response.status})`);
    error.status = response.status;
    error.payload = payload;
    throw error;
  }
  return payload;
}

export function showApiError(error, target) {
  if (!target) return;
  if (error.status === 403) target.textContent = 'Anda tidak punya akses ke fitur ini';
  else if (error.status === 422) target.textContent = 'Periksa kembali input yang ditandai.';
  else target.textContent = error.message || 'Terjadi kesalahan. Coba lagi.';
  target.classList.remove('hidden');
}
