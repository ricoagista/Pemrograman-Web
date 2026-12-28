const form = document.querySelector('#contact-form');
const status = document.querySelector('#contact-status');

if (form && status) {
  const fields = {
    nama: form.elements.nama,
    email: form.elements.email,
    pesan: form.elements.pesan,
  };
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function setStatus(message, type = 'error') {
    status.textContent = message;
    status.className = `text-[14px] ${type === 'success' ? 'text-emerald-600' : 'text-rose-600'}`;
    status.classList.remove('hidden');
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const nama = fields.nama.value.trim();
    const email = fields.email.value.trim();
    const pesan = fields.pesan.value.trim();

    if (!nama) {
      setStatus('Nama lengkap wajib diisi.');
      fields.nama.focus();
      return;
    }

    if (!email) {
      setStatus('Alamat email wajib diisi.');
      fields.email.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      setStatus('Format alamat email tidak valid.');
      fields.email.focus();
      return;
    }

    if (!pesan) {
      setStatus('Pesan wajib diisi.');
      fields.pesan.focus();
      return;
    }

    form.reset();
    setStatus(`Terima kasih, ${nama}. Pesan Anda berhasil dikirim.`, 'success');
  });
}
