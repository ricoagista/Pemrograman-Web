import { apiFetch, clearSession, getStoredUser, getToken } from './api.js';

const root = document.querySelector('#navbar-auth');
if (root) {
  const user = getStoredUser();
  if (!getToken() || !user) {
    root.innerHTML = '<a href="/login" class="hover:text-white">Login</a><a href="/register" class="hover:text-white">Register</a>';
  } else {
    root.innerHTML = `<span class="text-[#cccccc]">${user.name}</span>${user.role === 'creator' ? '<a href="/creator-studio" class="hover:text-white">Creator Studio</a>' : ''}<button id="navbar-logout" type="button" class="text-[#cccccc] hover:text-white">Logout</button>`;
    document.querySelector('#navbar-logout').addEventListener('click', async () => {
      try { await apiFetch('/api/auth/logout', { method: 'POST' }); } catch { /* A 401 still means the local session is finished. */ } finally { clearSession(); location.href = '/login'; }
    });
  }
}