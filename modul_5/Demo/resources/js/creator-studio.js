import { apiFetch, clearSession, getStoredUser, getToken, showApiError, validationErrors } from './api.js';
import { escapeHtml } from './app.js';

const user = getStoredUser();
const denied = document.querySelector('#access-denied');
const content = document.querySelector('#studio-content');
const message = document.querySelector('#studio-message');
const list = document.querySelector('#media-list');
const loading = document.querySelector('#loading');
const empty = document.querySelector('#empty');
const form = document.querySelector('#media-form');
const file = document.querySelector('#media-file');
const preview = document.querySelector('#file-preview');

if (!getToken()) location.href = '/login';
if (!user || user.role !== 'creator') { content.classList.add('hidden'); denied.classList.remove('hidden'); }

function notify(text, type = 'success') { message.textContent = text; message.className = `mb-6 rounded-lg p-3 text-sm ${type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`; setTimeout(() => message.classList.add('hidden'), 3000); }
function resetForm() { form.reset(); form.elements.id.value = ''; document.querySelector('#form-heading').textContent = 'Tambah media'; document.querySelector('#cancel-edit').classList.add('hidden'); preview.classList.add('hidden'); preview.removeAttribute('src'); }
function render(items) {
  list.innerHTML = items.map((media) => `<article class="border border-[#e0e0e0] rounded-[18px] overflow-hidden bg-white flex flex-col">${media.file_url ? `<img src="${escapeHtml(media.file_url)}" alt="" class="w-full h-40 object-cover">` : `<div class="h-40 bg-[#f5f5f7] flex items-center justify-center text-sm text-[#7a7a7a]">Tanpa thumbnail</div>`}<div class="p-4 flex-1"><h3 class="font-semibold">${escapeHtml(media.title)}</h3><p class="text-sm text-[#7a7a7a] mt-1">${escapeHtml(media.creator)} · ${escapeHtml(media.year)}</p><p class="text-xs text-[#7a7a7a] mt-2 capitalize">${escapeHtml(media.aura)} · ${escapeHtml(media.type)}</p></div><div class="p-4 pt-0 flex gap-2"><button data-edit="${media.id}" class="flex-1 rounded-full border border-[#0066cc] text-[#0066cc] py-2 text-sm">Edit</button><button data-delete="${media.id}" class="rounded-full border border-red-200 text-red-600 px-4 py-2 text-sm">Hapus</button></div></article>`).join('');
}
async function loadMedia() { loading.classList.remove('hidden'); empty.classList.add('hidden'); try { const result = await apiFetch('/api/creator-studio/media'); const items = result.data || []; render(items); if (!items.length) empty.classList.remove('hidden'); } catch (error) { showApiError(error, message); } finally { loading.classList.add('hidden'); } }

file.addEventListener('change', () => { const selected = file.files[0]; if (!selected) return preview.classList.add('hidden'); if (!['image/jpeg','image/png','image/webp'].includes(selected.type) || selected.size > 10 * 1024 * 1024) { file.value = ''; preview.classList.add('hidden'); notify('File harus JPG, JPEG, PNG, WEBP dan maksimal 10 MB.', 'error'); return; } preview.src = URL.createObjectURL(selected); preview.classList.remove('hidden'); });
form.addEventListener('submit', async (event) => { event.preventDefault(); const id = form.elements.id.value; const selected = file.files[0]; const data = { title: form.elements.title.value, creator: form.elements.creator.value, year: form.elements.year.value, aura: form.elements.aura.value, type: form.elements.type.value }; try { if (id && !selected) await apiFetch(`/api/creator-studio/media/${id}`, { method: 'PATCH', body: JSON.stringify(data) }); else { const body = new FormData(); if (id) body.append('_method', 'PATCH'); Object.entries(data).forEach(([key, value]) => body.append(key, value)); if (selected) body.append('file', selected); await apiFetch(id ? `/api/creator-studio/media/${id}` : '/api/creator-studio/media', { method: 'POST', body }); } notify(id ? 'Media berhasil diperbarui.' : 'Media berhasil ditambahkan.'); resetForm(); await loadMedia(); } catch (error) { showApiError(error, message); Object.entries(validationErrors(error)).forEach(([field, errors]) => notify(`${field}: ${errors[0]}`, 'error')); } });
list.addEventListener('click', async (event) => { const edit = event.target.closest('[data-edit]'); const remove = event.target.closest('[data-delete]'); if (edit) { const result = await apiFetch(`/api/creator-studio/media/${edit.dataset.edit}`); const media = result.data; Object.entries({ title: media.title, creator: media.creator, year: media.year, aura: media.aura, type: media.type }).forEach(([key, value]) => { form.elements[key].value = value; }); form.elements.id.value = media.id; document.querySelector('#form-heading').textContent = 'Edit media'; document.querySelector('#cancel-edit').classList.remove('hidden'); form.scrollIntoView({ behavior: 'smooth', block: 'start' }); } if (remove && confirm('Hapus media ini?')) { try { await apiFetch(`/api/creator-studio/media/${remove.dataset.delete}`, { method: 'DELETE' }); notify('Media berhasil dihapus.'); await loadMedia(); } catch (error) { showApiError(error, message); } } });
document.querySelector('#cancel-edit').addEventListener('click', resetForm); document.querySelector('#refresh-btn').addEventListener('click', loadMedia); if (user?.role === 'creator' && getToken()) loadMedia();