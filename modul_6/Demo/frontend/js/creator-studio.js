import { apiFetch, getStoredUser, getToken, showApiError, validationErrors } from './api.js';

function init() {
  const user = getStoredUser();
  if (!getToken() || user?.role !== 'creator') {
    sessionStorage.setItem('flipplay_message', 'Anda tidak punya akses ke fitur ini');
    window.location.replace('login.html');
    return;
  }

  const $ = s => document.querySelector(s);
  const form = $('#media-form'), list = $('#media-list'), loading = $('#loading'), empty = $('#empty');
  const message = $('#studio-message'), file = $('#media-file'), preview = $('#file-preview');
  const content = $('#studio-content'), fields = ['title', 'creator', 'year', 'aura', 'type'];
  content.classList.remove('hidden');

  function clearErrors() { form.querySelectorAll('[data-error]').forEach(e => { e.textContent = ''; e.classList.add('hidden'); }); }
  function errors(error) { Object.entries(validationErrors(error)).forEach(([key, messages]) => { let el = form.querySelector(`[data-error="${key}"]`); if (!el) { el = document.createElement('span'); el.dataset.error = key; el.className = 'text-sm text-red-600'; form.elements[key]?.after(el); } el.textContent = messages[0]; el.classList.remove('hidden'); }); }
  function notify(text, error = false) { message.textContent = text; message.className = `mb-6 rounded-lg p-3 text-sm ${error ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`; }
  function reset() { form.reset(); form.elements.id.value = ''; $('#form-heading').textContent = 'Tambah media'; $('#cancel-edit').classList.add('hidden'); preview.classList.add('hidden'); }
  function render(items) { list.replaceChildren(...items.map(media => { const article = document.createElement('article'); article.dataset.mediaId = media.id; article.className = 'border border-[#e0e0e0] rounded-[18px] overflow-hidden bg-white flex flex-col'; if (media.file_url) { const img = document.createElement('img'); img.src = media.file_url; img.alt = media.title || ''; img.className = 'w-full h-40 object-cover'; img.onerror = () => img.replaceWith(document.createTextNode('Gambar tidak dapat dimuat')); article.append(img); } const body = document.createElement('div'); body.className = 'p-4 flex-1'; const title = document.createElement('h3'); title.className = 'font-semibold'; title.textContent = media.title; const meta = document.createElement('p'); meta.className = 'text-sm text-[#7a7a7a]'; meta.textContent = `${media.creator} · ${media.year}`; body.append(title, meta); article.append(body); const actions = document.createElement('div'); actions.className = 'p-4 pt-0 flex gap-2'; const edit = document.createElement('button'); edit.dataset.edit = media.id; edit.textContent = 'Edit'; const del = document.createElement('button'); del.dataset.delete = media.id; del.textContent = 'Hapus'; actions.append(edit, del); article.append(actions); return article; })); }
  async function load() { loading.classList.remove('hidden'); try { const result = await apiFetch('/api/creator-studio/media'); render(result.data || []); empty.classList.toggle('hidden', !!result.data?.length); } catch (error) { showApiError(error, message); } finally { loading.classList.add('hidden'); } }
  form.addEventListener('submit', async event => { event.preventDefault(); clearErrors(); const button = form.querySelector('[type=submit]'); button.disabled = true; try { const id = form.elements.id.value; const body = new FormData(form); if (id) body.append('_method', 'PATCH'); await apiFetch(id ? `/api/creator-studio/media/${id}` : '/api/creator-studio/media', { method: 'POST', body }); notify(id ? 'Media berhasil diperbarui.' : 'Media berhasil ditambahkan.'); reset(); await load(); } catch (error) { errors(error); showApiError(error, message); } finally { button.disabled = false; } });
  list.addEventListener('click', async event => { const del = event.target.closest('[data-delete]'), edit = event.target.closest('[data-edit]'); if (del) { if (!confirm('Hapus media ini?')) return; del.disabled = true; try { await apiFetch(`/api/creator-studio/media/${del.dataset.delete}`, { method: 'DELETE' }); await load(); } catch (error) { showApiError(error, message); } finally { del.disabled = false; } } if (edit) { const result = await apiFetch(`/api/creator-studio/media/${edit.dataset.edit}`), media = result.data; fields.forEach(key => { form.elements[key].value = media[key] ?? ''; }); form.elements.id.value = media.id; $('#form-heading').textContent = 'Edit media'; $('#cancel-edit').classList.remove('hidden'); } });
  file?.addEventListener('change', () => { const selected = file.files[0]; if (selected) { preview.src = URL.createObjectURL(selected); preview.classList.remove('hidden'); } });
  $('#cancel-edit').addEventListener('click', reset); $('#refresh-btn').addEventListener('click', load); load();
}

init();