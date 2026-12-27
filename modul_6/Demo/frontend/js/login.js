import { apiFetch, saveSession, showApiError, validationErrors } from './api.js';

const form = document.querySelector('#login-form');
const errorBox = document.querySelector('#form-error');
const message = new URLSearchParams(location.search).get('message') || sessionStorage.getItem('flipplay_message');
if (message && errorBox) { errorBox.textContent = message; errorBox.classList.remove('hidden'); sessionStorage.removeItem('flipplay_message'); }

if (!form || !errorBox) {
  // Halaman lain tidak memakai form login.
} else form.addEventListener('submit', async (event) => {
  event.preventDefault();
  document.querySelectorAll('[data-error]').forEach((el) => el.classList.add('hidden'));
  errorBox.classList.add('hidden');
  const button = form.querySelector('button');
  button.disabled = true;
  try {
    const payload = Object.fromEntries(new FormData(form));
    const result = await apiFetch('/api/auth/login', { method: 'POST', body: JSON.stringify(payload) });
    saveSession(result.token, result.user);
    location.href = result.user.role === 'creator' ? 'creator-studio.html' : 'index.html';
  } catch (error) {
    const errors = validationErrors(error);
    Object.entries(errors).forEach(([field, messages]) => {
      const el = document.querySelector(`[data-error="${field}"]`);
      if (el) { el.textContent = messages[0]; el.classList.remove('hidden'); }
    });
    showApiError(error, errorBox);
  } finally { button.disabled = false; }
});