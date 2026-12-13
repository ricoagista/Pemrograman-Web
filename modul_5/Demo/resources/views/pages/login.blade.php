@extends('layouts.app')
@section('title', 'Login - FlipPlay')
@section('content')
<section class="max-w-md mx-auto px-6 py-16">
  <div class="bg-white border border-[#e0e0e0] rounded-[18px] p-8 shadow-sm">
    <p class="text-sm font-semibold text-[#0066cc] mb-2">FlipPlay account</p>
    <h1 class="text-3xl font-semibold mb-2">Masuk</h1>
    <p class="text-[#7a7a7a] mb-8">Gunakan akunmu untuk membuka koleksi dan Creator Studio.</p>
    <div id="form-error" class="hidden mb-5 rounded-lg bg-red-50 border border-red-200 text-red-700 p-3 text-sm"></div>
    <form id="login-form" class="space-y-5" novalidate>
      <label class="block text-sm font-medium">Email<input name="email" type="email" autocomplete="email" required class="mt-2 w-full rounded-lg border border-[#d5d5d5] px-3 py-2.5 focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20"><span data-error="email" class="hidden text-sm text-red-600 mt-1"></span></label>
      <label class="block text-sm font-medium">Password<input name="password" type="password" autocomplete="current-password" required class="mt-2 w-full rounded-lg border border-[#d5d5d5] px-3 py-2.5 focus:border-[#0066cc] focus:ring-2 focus:ring-[#0066cc]/20"><span data-error="password" class="hidden text-sm text-red-600 mt-1"></span></label>
      <button class="w-full rounded-full bg-[#0066cc] text-white py-3 font-medium hover:bg-[#0071e3] disabled:opacity-50" type="submit">Masuk</button>
    </form>
    <p class="mt-6 text-sm text-[#7a7a7a]">Belum punya akun? <a class="text-[#0066cc]" href="{{ url('/register') }}">Daftar</a></p>
  </div>
</section>
@endsection
@section('scripts')<script type="module" src="{{ asset('js/login.js') }}"></script>@endsection