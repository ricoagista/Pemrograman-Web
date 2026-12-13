@extends('layouts.app')
@section('title', 'Creator Studio - FlipPlay')
@section('content')
<section class="max-w-6xl mx-auto px-6 py-12">
  <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
    <div><p class="text-sm font-semibold text-[#0066cc] mb-2">Creator Studio</p><h1 class="text-4xl font-semibold">Kelola media</h1><p class="text-[#7a7a7a] mt-2">Tambah, ubah, dan hapus konten yang kamu terbitkan.</p></div>
    <button id="refresh-btn" class="rounded-full border border-[#0066cc] text-[#0066cc] px-5 py-2.5 hover:bg-[#0066cc]/5">Muat ulang</button>
  </div>
  <div id="studio-message" class="hidden mb-6 rounded-lg p-3 text-sm"></div>
  <div id="access-denied" class="hidden rounded-[18px] border border-red-200 bg-red-50 text-red-700 p-6">Anda tidak punya akses ke fitur ini.</div>
  <div id="studio-content" class="grid lg:grid-cols-[320px_1fr] gap-8">
    <form id="media-form" class="bg-[#f5f5f7] border border-[#e0e0e0] rounded-[18px] p-6 h-fit space-y-4" enctype="multipart/form-data">
      <h2 id="form-heading" class="text-xl font-semibold">Tambah media</h2><input type="hidden" name="id">
      <label class="block text-sm font-medium">Judul<input name="title" required class="field mt-2 w-full rounded-lg border border-[#d5d5d5] px-3 py-2.5"></label>
      <label class="block text-sm font-medium">Kreator<input name="creator" required class="field mt-2 w-full rounded-lg border border-[#d5d5d5] px-3 py-2.5"></label>
      <label class="block text-sm font-medium">Tahun<input name="year" type="number" required class="field mt-2 w-full rounded-lg border border-[#d5d5d5] px-3 py-2.5"></label>
      <label class="block text-sm font-medium">Aura<select name="aura" class="field mt-2 w-full rounded-lg border border-[#d5d5d5] px-3 py-2.5"><option value="Cozy">Cozy</option><option value="High Energy">High Energy</option><option value="Melancholy">Melancholy</option></select></label>
      <label class="block text-sm font-medium">Tipe<select name="type" required class="field mt-2 w-full rounded-lg border border-[#d5d5d5] px-3 py-2.5"><option value="anime">Anime</option><option value="manga">Manga</option></select></label>
      <label class="block text-sm font-medium">Thumbnail<input id="media-file" name="file" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" class="mt-2 w-full text-sm"><span class="block text-xs text-[#7a7a7a] mt-1">JPG, JPEG, PNG, atau WEBP, maksimal 10 MB.</span></label>
      <img id="file-preview" class="hidden w-full h-36 object-cover rounded-lg" alt="Preview thumbnail">
      <div class="flex gap-2"><button class="flex-1 rounded-full bg-[#0066cc] text-white py-2.5 hover:bg-[#0071e3]" type="submit">Simpan</button><button id="cancel-edit" class="hidden rounded-full border border-[#ccc] px-4" type="button">Batal</button></div>
    </form>
    <div><div id="loading" class="hidden text-[#7a7a7a] py-8">Memuat media...</div><div id="empty" class="hidden border border-dashed border-[#ccc] rounded-[18px] p-10 text-center text-[#7a7a7a]">Belum ada media. Tambahkan media pertama dari form.</div><div id="media-list" class="grid sm:grid-cols-2 xl:grid-cols-3 gap-5"></div></div>
  </div>
</section>
@endsection
@section('scripts')<script type="module" src="{{ asset('js/creator-studio.js') }}"></script>@endsection