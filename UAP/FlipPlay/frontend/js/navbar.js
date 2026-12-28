import { apiFetch, clearSession, getStoredUser, getToken } from './api.js';

const root = document.querySelector('#navbar-auth');

function addLink(parent, href, text) {
  const link = document.createElement('a');
  link.href = href;
  link.className = 'hover:text-white';
  link.textContent = text;
  parent.append(link);
}
if (root) {
  const user = getStoredUser();
  root.replaceChildren();
  if (!getToken() || !user) {
    addLink(root, 'login.html', 'Login');
    addLink(root, 'register.html', 'Register');
  } else {
    const name = document.createElement('span');
    name.className = 'text-[#cccccc]';
    name.textContent = user.name;
    root.append(name);
    if (user.role === 'creator') addLink(root, 'creator-studio.html', 'Creator Studio');
    const logout = document.createElement('button');
    logout.id = 'navbar-logout';
    logout.type = 'button';
    logout.className = 'text-[#cccccc] hover:text-white';
    logout.textContent = 'Logout';
    root.append(logout);
    document.querySelector('#navbar-logout').addEventListener('click', async () => {
      try { await apiFetch('/api/auth/logout', { method: 'POST' }); } catch { /* A 401 still means the local session is finished. */ } finally { clearSession(); location.href = 'login.html'; }
    });
  }
}