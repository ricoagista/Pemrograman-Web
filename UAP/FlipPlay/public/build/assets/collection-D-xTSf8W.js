import{s as w,g,a as y,b as c,r as T,e as i}from"./app-CTFAuTgZ.js";const v=document.querySelectorAll(".user-select-btn"),u=document.querySelector("#user-avatar"),p=document.querySelector("#user-display-name"),m=document.querySelector("#user-display-email"),f=document.querySelector("#collection-count-badge"),b=document.querySelector("#collection-loading"),x=document.querySelector("#collection-error"),d=document.querySelector("#collection-empty"),l=document.querySelector("#collection-list"),h=document.querySelector("#collection-retry-btn");function $(t){u&&(u.textContent=(t.name||"U").charAt(0).toUpperCase()),p&&(p.textContent=t.name),m&&(m.textContent=t.email),v.forEach(e=>{Number(e.dataset.userId)===t.id?e.className="user-select-btn active px-5 py-2 rounded-full text-[14px] font-medium transition bg-[#0066cc] text-white shadow-sm":e.className="user-select-btn px-5 py-2 rounded-full text-[14px] font-medium transition text-[#1d1d1f] hover:bg-[#f5f5f7]"})}function k(t){const e=T(t),a=i(t.title),s=i(t.creator),r=i(t.year),n=i(t.aura),L=i(t.type);return`
    <article class="group bg-white border border-[#e0e0e0] rounded-[18px] p-4 transition duration-200 hover:border-[#cccccc] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col justify-between">
      <div>
        <div class="mb-4">
          ${e}
        </div>
        <h3 class="text-[17px] font-semibold text-[#1d1d1f] tracking-[-0.374px] mb-1 line-clamp-1 group-hover:text-[#0066cc] transition">
          ${a}
        </h3>
        <p class="text-[13px] text-[#7a7a7a] mb-3 line-clamp-1">Kreator: ${s}</p>
        <div class="flex items-center gap-2 mb-4 text-[12px] text-[#7a7a7a]">
          <span class="px-2 py-0.5 rounded-full bg-[#f5f5f7] border border-[#e0e0e0] text-[#1d1d1f] font-medium">${r}</span>
          <span class="px-2 py-0.5 rounded-full bg-[#f5f5f7] border border-[#e0e0e0] capitalize">${n}</span>
          <span class="px-2 py-0.5 rounded-full bg-[#f5f5f7] border border-[#e0e0e0] uppercase font-semibold text-[10px]">${L}</span>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2 pt-2 border-t border-[#f0f0f0]">
        <a
          href="/media/${t.id}"
          class="inline-flex items-center justify-center h-9 px-3 bg-transparent border border-[#0066cc] text-[#0066cc] text-[13px] font-medium rounded-full hover:bg-[#0066cc]/5 active:scale-95 transition"
        >
          Detail
        </a>
        <button
          type="button"
          data-media-id="${t.id}"
          data-media-title="${a}"
          class="btn-remove-collection inline-flex items-center justify-center h-9 px-3 bg-transparent border border-rose-500 text-rose-600 hover:bg-rose-50 text-[13px] font-medium rounded-full active:scale-95 transition disabled:opacity-50"
        >
          Hapus
        </button>
      </div>
    </article>
  `}async function o(){const t=g();$(t);try{b.classList.remove("hidden"),x.classList.add("hidden"),d.classList.add("hidden"),l.innerHTML="";const e=await fetch(`/api/users/${t.id}/collection`,{headers:{Accept:"application/json"}});if(!e.ok)throw new Error(`HTTP Error: ${e.status}`);const a=await y(e),s=a&&Array.isArray(a.data)?a.data:[];f&&(f.textContent=`${s.length} Media Tersimpan`),s.length===0?(d.classList.remove("hidden"),l.innerHTML=""):(d.classList.add("hidden"),l.innerHTML=s.map(k).join(""))}catch(e){console.error("Failed to load user collection:",e),x.classList.remove("hidden")}finally{b.classList.add("hidden")}}async function E(t,e){const a=g();try{const s=await fetch(`/api/users/${a.id}/collection/${t}`,{method:"DELETE",headers:{Accept:"application/json"}}),r=await y(s).catch(()=>({}));if(s.status===200)c(`"${e||"Media"}" berhasil dihapus dari koleksi ${a.name}.`,"success"),await o();else if(s.status===404){const n=r&&r.message?r.message:"Media tidak ditemukan dalam koleksi.";c(n,"warning"),await o()}else{const n=r&&r.message?r.message:"Gagal menghapus media dari koleksi.";c(n,"error")}}catch(s){console.error("Failed to delete media from collection:",s),c("Gagal menghubungi server REST API. Periksa jaringan Anda.","error")}}v.forEach(t=>{t.addEventListener("click",()=>{const e=Number(t.dataset.userId);w(e),o()})});l.addEventListener("click",async t=>{const e=t.target.closest(".btn-remove-collection");if(!e)return;const a=e.dataset.mediaId,s=e.dataset.mediaTitle,r=e.innerHTML;e.disabled=!0,e.innerHTML='<span class="inline-block animate-spin w-3 h-3 border-2 border-rose-500 border-t-transparent rounded-full"></span>';try{await E(a,s)}finally{e.disabled=!1,e.innerHTML=r}});h&&h.addEventListener("click",()=>{o()});window.addEventListener("flipplay:user-changed",()=>{o()});o();
