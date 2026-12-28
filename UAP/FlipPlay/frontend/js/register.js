import { apiFetch, showApiError, validationErrors } from './api.js';

const form = document.querySelector('#register-form');
const errorBox = document.querySelector('#form-error');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  document.querySelectorAll('[data-error]').forEach((el) => el.classList.add('hidden'));
  errorBox.classList.add('hidden');
  const button = form.querySelector('button'); button.disabled = true;
  try {
    const payload = Object.fromEntries(new FormData(form));
    delete payload.role;
    await apiFetch('/api/auth/register', { method: 'POST', body: JSON.stringify(payload) });
    location.href = 'login.html?message=' + encodeURIComponent('Registrasi berhasil, silakan login');
  } catch (error) {
    Object.entries(validationErrors(error)).forEach(([field, messages]) => {
      const el = document.querySelector(`[data-error="${field}"]`);
      if (el) { el.textContent = messages[0]; el.classList.remove('hidden'); }
    });
    showApiError(error, errorBox);
  } finally { button.disabled = false; }
});