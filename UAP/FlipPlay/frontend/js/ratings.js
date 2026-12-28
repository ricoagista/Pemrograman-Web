import { apiFetch, getToken, showApiError } from './api.js';
import { escapeHtml, showToast } from './app.js';

const LABELS = {
  1: 'Sangat Buruk',
  2: 'Buruk',
  3: 'Cukup',
  4: 'Baik',
  5: 'Sangat Baik',
};

const loadingEl = document.querySelector('#ratings-loading');
const errorEl = document.querySelector('#ratings-error');
const errorTextEl = document.querySelector('#ratings-error-text');
const retryBtn = document.querySelector('#ratings-retry-btn');
const emptyEl = document.querySelector('#ratings-empty');
const actionErrorEl = document.querySelector('#ratings-action-error');
const listEl = document.querySelector('#ratings-list');

let ratings = [];

function ratingOptions(selected) {
  return [1, 2, 3, 4, 5]
    .map((value) => `<option value="${value}" ${Number(selected) === value ? 'selected' : ''}>${value} - ${LABELS[value]}</option>`)
    .join('');
}

function renderRatingItem(item) {
  const media = item.media || {};
  const mediaId = media.id || item.media_id;
  const title = media.title || `Media #${item.media_id}`;
  const meta = [media.creator, media.year, media.type ? String(media.type).toUpperCase() : null, media.aura]
    .filter((part) => part !== null && part !== undefined && part !== '')
    .map((part) => escapeHtml(part))
    .join(' &middot; ');

  return `
    <article class="bg-white border border-[#e0e0e0] rounded-[18px] p-5 sm:p-6" data-rating-id="${item.id}">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div class="min-w-0">
          <h2 class="text-xl font-semibold text-[#1d1d1f] break-words">${escapeHtml(title)}</h2>
          <p class="text-[13px] text-[#7a7a7a] mt-1">${meta || 'Media FlipPlay'}</p>
        </div>
        <span class="inline-flex items-center rounded-full bg-[#f5f5f7] border border-[#e0e0e0] px-3 py-1 text-[13px] font-medium text-[#1d1d1f] shrink-0">
          ${escapeHtml(item.rating)} - ${escapeHtml(item.label || LABELS[item.rating] || '')}
        </span>
      </div>
      <div class="mt-4 flex flex-wrap items-center gap-3">
        <label class="text-[13px] text-[#7a7a7a]">
          Ubah rating
          <select data-rating-select="${item.id}" class="ml-2 rounded-lg border border-[#d5d5d5] px-3 py-2 text-[14px] text-[#1d1d1f] bg-white focus:border-[#0066cc] focus:outline-none">
            ${ratingOptions(item.rating)}
          </select>
        </label>
        <button type="button" data-rating-update="${item.id}" class="rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[14px] font-medium px-5 py-2 active:scale-95 transition">
          Simpan Perubahan
        </button>
        <button type="button" data-rating-delete="${item.id}" class="rounded-full border border-red-300 text-red-600 hover:bg-red-50 text-[14px] font-medium px-5 py-2 active:scale-95 transition">
          Hapus
        </button>
        <a href="detail.html?id=${encodeURIComponent(mediaId)}" class="text-[13px] text-[#0066cc] hover:text-[#0071e3] font-medium">
          Lihat Detail
        </a>
      </div>
    </article>
  `;
}

function renderRatings() {
  if (!ratings.length) {
    listEl.innerHTML = '';
    emptyEl.classList.remove('hidden');
    return;
  }
  emptyEl.classList.add('hidden');
  listEl.innerHTML = ratings.map(renderRatingItem).join('');
}

async function loadRatings() {
  loadingEl.classList.remove('hidden');
  errorEl.classList.add('hidden');
  emptyEl.classList.add('hidden');
  actionErrorEl.classList.add('hidden');
  listEl.innerHTML = '';

  try {
    const json = await apiFetch('/api/users/me/ratings');
    ratings = Array.isArray(json?.data) ? json.data : [];
    renderRatings();
  } catch (err) {
    if (err.status !== 401) {
      showApiError(err, errorTextEl);
      errorEl.classList.remove('hidden');
    }
  } finally {
    loadingEl.classList.add('hidden');
  }
}

async function updateRating(id, button) {
  const select = listEl.querySelector(`select[data-rating-select="${id}"]`);
  const item = ratings.find((rating) => Number(rating.id) === Number(id));
  if (!select || !item) return;

  actionErrorEl.classList.add('hidden');
  button.disabled = true;
  try {
    const json = await apiFetch(`/api/users/me/ratings/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ rating: Number(select.value) }),
    });
    ratings = ratings.map((rating) => (Number(rating.id) === Number(id) ? json.data : rating));
    renderRatings();
    showToast('Rating berhasil diperbarui.', 'success');
  } catch (err) {
    if (err.status !== 401) showApiError(err, actionErrorEl);
    button.disabled = false;
  }
}

async function deleteRating(id, button) {
  const item = ratings.find((rating) => Number(rating.id) === Number(id));
  if (!item) return;

  const title = item.media?.title || `Media #${item.media_id}`;
  if (!window.confirm(`Hapus rating untuk "${title}"?`)) return;

  actionErrorEl.classList.add('hidden');
  button.disabled = true;
  try {
    await apiFetch(`/api/users/me/ratings/${id}`, { method: 'DELETE' });
    ratings = ratings.filter((rating) => Number(rating.id) !== Number(id));
    renderRatings();
    showToast('Rating berhasil dihapus.', 'success');
  } catch (err) {
    if (err.status !== 401) showApiError(err, actionErrorEl);
    button.disabled = false;
  }
}

listEl.addEventListener('click', (event) => {
  const updateBtn = event.target.closest('[data-rating-update]');
  if (updateBtn) {
    updateRating(Number(updateBtn.dataset.ratingUpdate), updateBtn);
    return;
  }

  const deleteBtn = event.target.closest('[data-rating-delete]');
  if (deleteBtn) {
    deleteRating(Number(deleteBtn.dataset.ratingDelete), deleteBtn);
  }
});

retryBtn?.addEventListener('click', loadRatings);

if (!getToken()) {
  location.href = 'login.html';
} else {
  loadRatings();
}
