import { apiFetch, getToken, showApiError } from './api.js';
import {
  escapeHtml,
  renderMediaPoster,
  addMediaToCollection,
} from './app.js';

const detailCard = document.querySelector('#detail-card');
const loadingEl = document.querySelector('#detail-loading');
const errorEl = document.querySelector('#detail-error');
const contentEl = document.querySelector('#detail-content');
const posterWrapper = document.querySelector('#detail-poster-wrapper');

const titleEl = document.querySelector('#detail-title');
const creatorEl = document.querySelector('#detail-creator');
const yearEl = document.querySelector('#detail-year');
const typeTextEl = document.querySelector('#detail-type-text');
const auraTextEl = document.querySelector('#detail-aura-text');
const typeBadgeEl = document.querySelector('#detail-type-badge');
const auraBadgeEl = document.querySelector('#detail-aura-badge');
const addBtn = document.querySelector('#detail-add-btn');
const collectorsList = document.querySelector('#detail-collectors-list');

const errorTitle = document.querySelector('#error-title');
const errorDesc = document.querySelector('#error-desc');

const ratingInputs = document.querySelectorAll('input[name="detail-rating"]');
const ratingCurrentEl = document.querySelector('#detail-rating-current');
const ratingSaveBtn = document.querySelector('#detail-rating-save');
const ratingLoginEl = document.querySelector('#detail-rating-login');
const ratingErrorEl = document.querySelector('#detail-rating-error');
const ratingMessageEl = document.querySelector('#detail-rating-message');

const RATING_LABELS = {
  1: 'Sangat Buruk',
  2: 'Buruk',
  3: 'Cukup',
  4: 'Baik',
  5: 'Sangat Baik',
};

let currentMedia = null;
let currentUserRating = null;

async function loadMediaDetail() {
  const mediaId = new URLSearchParams(location.search).get('id') || (detailCard ? detailCard.dataset.mediaId : null);
  if (!mediaId) return;

  try {
    loadingEl.classList.remove('hidden');
    errorEl.classList.add('hidden');
    contentEl.classList.add('hidden');

    let json;
    try {
      json = await apiFetch(`/api/media/${mediaId}`);
    } catch (err) {
      if (err.status === 404) {
        errorTitle.textContent = 'Media Tidak Ditemukan (404)';
        errorDesc.textContent = `Media dengan ID #${mediaId} tidak ditemukan di katalog sistem.`;
        errorEl.classList.remove('hidden');
        return;
      }
      throw err;
    }

    if (!json || !json.data) {
      throw new Error('Format data media kosong atau tidak sesuai.');
    }

    const media = json.data;
    currentMedia = media;

    // Render details
    renderDetail(media);
    contentEl.classList.remove('hidden');
    await loadUserRating(media.id);
  } catch (err) {
    console.error('Failed to load media detail:', err);
    errorTitle.textContent = 'Gagal Memuat Data';
    errorDesc.textContent = 'Terjadi kesalahan saat memuat data media dari REST API FlipPlay.';
    errorEl.classList.remove('hidden');
  } finally {
    loadingEl.classList.add('hidden');
  }
}

function renderDetail(media) {
  // Update document title
  document.title = `${media.title} - FlipPlay`;

  // Render poster
  posterWrapper.innerHTML = renderMediaPoster(media);

  titleEl.textContent = media.title;
  creatorEl.textContent = `Kreator: ${media.creator}`;
  yearEl.textContent = media.year;
  typeTextEl.textContent = media.type;
  auraTextEl.textContent = media.aura;

  typeBadgeEl.textContent = (media.type || '').toUpperCase();
  auraBadgeEl.textContent = media.aura || '';

  // Render Collectors List
  renderCollectors(media.users || []);
}

function renderCollectors(users) {
  if (!collectorsList) return;

  if (!Array.isArray(users) || users.length === 0) {
    collectorsList.innerHTML = `
      <div class="p-4 rounded-[12px] bg-[#f5f5f7] border border-[#e0e0e0] text-[13px] text-[#7a7a7a] flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-[#cccccc]"></span>
        <span>Belum ada pengguna yang memasukkan media ini ke dalam koleksi mereka.</span>
      </div>
    `;
    return;
  }

  collectorsList.innerHTML = users
    .map((u) => {
      const initial = escapeHtml((u.name || 'U').charAt(0).toUpperCase());
      const safeName = escapeHtml(u.name || 'Pengguna');
      const safeEmail = escapeHtml(u.email || '');

      return `
        <div class="flex items-center justify-between p-3 rounded-[12px] bg-[#f5f5f7] border border-[#e0e0e0] transition hover:border-[#cccccc]">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-[#1d1d1f] text-white flex items-center justify-center font-bold text-[13px]">
              ${initial}
            </div>
            <div>
              <p class="text-[14px] font-semibold text-[#1d1d1f]">${safeName}</p>
              <p class="text-[12px] text-[#7a7a7a]">${safeEmail}</p>
            </div>
          </div>
          <span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white border border-[#e0e0e0] text-[#7a7a7a]">
            Kolektor
          </span>
        </div>
      `;
    })
    .join('');
}

function hideRatingMessages() {
  ratingErrorEl?.classList.add('hidden');
  ratingMessageEl?.classList.add('hidden');
}

function syncRatingUi() {
  if (!ratingSaveBtn) return;

  const loggedIn = !!getToken();
  ratingLoginEl?.classList.toggle('hidden', loggedIn);

  ratingInputs.forEach((input) => {
    input.checked = currentUserRating
      ? Number(input.value) === Number(currentUserRating.rating)
      : false;
  });

  if (ratingCurrentEl) {
    ratingCurrentEl.textContent = currentUserRating
      ? `Rating Anda: ${currentUserRating.rating} - ${currentUserRating.label || RATING_LABELS[currentUserRating.rating] || ''}`
      : 'Belum dinilai';
  }

  if (!loggedIn) {
    ratingSaveBtn.textContent = 'Login untuk Memberi Rating';
  } else {
    ratingSaveBtn.textContent = currentUserRating ? 'Ubah Rating' : 'Simpan Rating';
  }
}

async function loadUserRating(mediaId) {
  hideRatingMessages();
  if (!ratingSaveBtn) return;

  if (!getToken()) {
    currentUserRating = null;
    syncRatingUi();
    return;
  }

  try {
    const json = await apiFetch('/api/users/me/ratings');
    currentUserRating = (json.data || []).find((r) => Number(r.media_id) === Number(mediaId)) || null;
    syncRatingUi();
  } catch (err) {
    if (err.status !== 401) showApiError(err, ratingErrorEl);
  }
}

ratingInputs.forEach((input) => {
  input.addEventListener('change', () => {
    hideRatingMessages();
    if (!getToken()) {
      location.href = 'login.html';
    }
  });
});

if (ratingSaveBtn) {
  ratingSaveBtn.addEventListener('click', async () => {
    if (!getToken()) {
      location.href = 'login.html';
      return;
    }
    if (!currentMedia) return;

    const checked = document.querySelector('input[name="detail-rating"]:checked');
    if (!checked) {
      hideRatingMessages();
      ratingErrorEl.textContent = 'Pilih rating 1-5 terlebih dahulu.';
      ratingErrorEl.classList.remove('hidden');
      return;
    }

    const rating = Number(checked.value);
    ratingSaveBtn.disabled = true;
    ratingSaveBtn.textContent = 'Menyimpan...';
    hideRatingMessages();

    try {
      let json;
      if (currentUserRating) {
        json = await apiFetch(`/api/users/me/ratings/${currentUserRating.id}`, {
          method: 'PATCH',
          body: JSON.stringify({ rating }),
        });
      } else {
        json = await apiFetch('/api/users/me/ratings', {
          method: 'POST',
          body: JSON.stringify({ media_id: Number(currentMedia.id), rating }),
        });
      }
      currentUserRating = json.data;
      syncRatingUi();
      ratingMessageEl.textContent = `Rating ${currentUserRating.rating} - ${currentUserRating.label || RATING_LABELS[currentUserRating.rating] || ''} berhasil disimpan.`;
      ratingMessageEl.classList.remove('hidden');
    } catch (err) {
      showApiError(err, ratingErrorEl);
    } finally {
      ratingSaveBtn.disabled = false;
      if (ratingSaveBtn.textContent === 'Menyimpan...') syncRatingUi();
    }
  });
}

// Add to collection button listener
if (addBtn) {
  addBtn.addEventListener('click', async () => {
    if (!currentMedia) return;

    const originalText = addBtn.innerHTML;
    addBtn.disabled = true;
    addBtn.innerHTML = `<span class="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></span>Menyimpan...`;

    try {
      const success = await addMediaToCollection(currentMedia.id, currentMedia.title);
      if (success) {
        // Refresh details to show user in collectors list
        await loadMediaDetail();
      }
    } finally {
      addBtn.disabled = false;
      addBtn.innerHTML = originalText;
    }
  });
}

// Initial load
loadMediaDetail();
