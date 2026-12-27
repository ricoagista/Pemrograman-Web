import{a as x,r as b,e as d,c as g}from"./app-CTFAuTgZ.js";const l=document.querySelector("#detail-card"),c=document.querySelector("#detail-loading"),i=document.querySelector("#detail-error"),u=document.querySelector("#detail-content"),h=document.querySelector("#detail-poster-wrapper"),k=document.querySelector("#detail-title"),S=document.querySelector("#detail-creator"),q=document.querySelector("#detail-year"),v=document.querySelector("#detail-type-text"),w=document.querySelector("#detail-aura-text"),C=document.querySelector("#detail-type-badge"),E=document.querySelector("#detail-aura-badge"),a=document.querySelector("#detail-add-btn"),s=document.querySelector("#detail-collectors-list"),p=document.querySelector("#error-title"),m=document.querySelector("#error-desc");let o=null;async function f(){const e=l?l.dataset.mediaId:null;if(e)try{c.classList.remove("hidden"),i.classList.add("hidden"),u.classList.add("hidden");const t=await fetch(`/api/media/${e}`,{headers:{Accept:"application/json"}});if(t.status===404){p.textContent="Media Tidak Ditemukan (404)",m.textContent=`Media dengan ID #${e} tidak ditemukan di katalog sistem.`,i.classList.remove("hidden");return}if(!t.ok)throw new Error(`HTTP Error: ${t.status}`);const r=await x(t);if(!r||!r.data)throw new Error("Format data media kosong atau tidak sesuai.");const n=r.data;o=n,T(n),u.classList.remove("hidden")}catch(t){console.error("Failed to load media detail:",t),p.textContent="Gagal Memuat Data",m.textContent="Terjadi kesalahan saat memuat data media dari REST API FlipPlay.",i.classList.remove("hidden")}finally{c.classList.add("hidden")}}function T(e){document.title=`${e.title} - FlipPlay`,h.innerHTML=b(e),k.textContent=e.title,S.textContent=`Kreator: ${e.creator}`,q.textContent=e.year,v.textContent=e.type,w.textContent=e.aura,C.textContent=(e.type||"").toUpperCase(),E.textContent=e.aura||"",L(e.users||[])}function L(e){if(s){if(!Array.isArray(e)||e.length===0){s.innerHTML=`
      <div class="p-4 rounded-[12px] bg-[#f5f5f7] border border-[#e0e0e0] text-[13px] text-[#7a7a7a] flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-[#cccccc]"></span>
        <span>Belum ada pengguna yang memasukkan media ini ke dalam koleksi mereka.</span>
      </div>
    `;return}s.innerHTML=e.map(t=>{const r=d((t.name||"U").charAt(0).toUpperCase()),n=d(t.name||"Pengguna"),y=d(t.email||"");return`
        <div class="flex items-center justify-between p-3 rounded-[12px] bg-[#f5f5f7] border border-[#e0e0e0] transition hover:border-[#cccccc]">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-[#1d1d1f] text-white flex items-center justify-center font-bold text-[13px]">
              ${r}
            </div>
            <div>
              <p class="text-[14px] font-semibold text-[#1d1d1f]">${n}</p>
              <p class="text-[12px] text-[#7a7a7a]">${y}</p>
            </div>
          </div>
          <span class="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white border border-[#e0e0e0] text-[#7a7a7a]">
            Kolektor
          </span>
        </div>
      `}).join("")}}a&&a.addEventListener("click",async()=>{if(!o)return;const e=a.innerHTML;a.disabled=!0,a.innerHTML='<span class="inline-block animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full mr-2"></span>Menyimpan...';try{await g(o.id,o.title)&&await f()}finally{a.disabled=!1,a.innerHTML=e}});f();
