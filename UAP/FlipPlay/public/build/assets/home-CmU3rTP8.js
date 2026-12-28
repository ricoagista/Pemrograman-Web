import{c as M,a as H,g as C,r as I,e as c}from"./app-CTFAuTgZ.js";let u="Semua",f="Semua",b="",i=1,l=0,x=null;const v=document.querySelector("#vibe-search"),p=document.querySelector("#vibe-list"),h=document.querySelector("#loading-message"),y=document.querySelector("#error-message"),L=document.querySelector("#empty-message"),r=document.querySelector("#vibe-pagination"),S=document.querySelector("#retry-btn"),T=document.querySelector("#vibe-active-user-name"),E=document.querySelectorAll(".aura-btn"),w=document.querySelectorAll(".type-btn"),m=["bg-[#0066cc]","hover:bg-[#0071e3]","text-white"],g=["bg-[#e0e0e0]","hover:bg-[#cccccc]","text-[#1d1d1f]"],$=[...m,...g];function A(){if(!T)return;const e=C();T.textContent=`${e.name} (ID: ${e.id})`}function _(e){const t=I(e),s=c(e.title),n=c(e.creator),a=c(e.year),d=c(e.aura),q=c(e.type);return`
    <article class="group bg-white border border-[#e0e0e0] rounded-[18px] p-4 transition duration-200 hover:border-[#cccccc] hover:shadow-[0_4px_20px_rgba(0,0,0,0.06)] flex flex-col justify-between">
      <div>
        <div class="mb-4">
          ${t}
        </div>
        <h3 class="text-[17px] font-semibold text-[#1d1d1f] tracking-[-0.374px] mb-1 line-clamp-1 group-hover:text-[#0066cc] transition">
          ${s}
        </h3>
        <p class="text-[13px] text-[#7a7a7a] mb-3 line-clamp-1">Kreator: ${n}</p>
        <div class="flex items-center gap-2 mb-4 text-[12px] text-[#7a7a7a]">
          <span class="px-2 py-0.5 rounded-full bg-[#f5f5f7] border border-[#e0e0e0] text-[#1d1d1f] font-medium">${a}</span>
          <span class="px-2 py-0.5 rounded-full bg-[#f5f5f7] border border-[#e0e0e0] capitalize">${d}</span>
          <span class="px-2 py-0.5 rounded-full bg-[#f5f5f7] border border-[#e0e0e0] uppercase font-semibold text-[10px]">${q}</span>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2 pt-2 border-t border-[#f0f0f0]">
        <a
          href="/media/${e.id}"
          class="inline-flex items-center justify-center h-9 px-3 bg-transparent border border-[#0066cc] text-[#0066cc] text-[13px] font-medium rounded-full hover:bg-[#0066cc]/5 active:scale-95 transition"
        >
          Detail
        </a>
        <button
          type="button"
          data-media-id="${e.id}"
          data-media-title="${s}"
          class="btn-add-collection inline-flex items-center justify-center h-9 px-3 bg-[#0066cc] hover:bg-[#0071e3] text-white text-[13px] font-medium rounded-full active:scale-95 transition disabled:opacity-50"
        >
          + Koleksi
        </button>
      </div>
    </article>
  `}function k(e,t){if(!r)return;if(!e||e.last_page<=1){r.classList.add("hidden"),r.innerHTML="";return}r.classList.remove("hidden");const s=!t||!t.prev,n=!t||!t.next;r.innerHTML=`
    <button
      id="btn-prev-page"
      ${s?"disabled":""}
      class="px-4 py-1.5 rounded-full text-[13px] font-medium border border-[#e0e0e0] bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] disabled:opacity-40 disabled:pointer-events-none transition"
    >
      &larr; Sebelumnya
    </button>
    <span class="text-[13px] text-[#7a7a7a] font-medium px-2">
      Halaman ${e.current_page} dari ${e.last_page} (${e.total} media)
    </span>
    <button
      id="btn-next-page"
      ${n?"disabled":""}
      class="px-4 py-1.5 rounded-full text-[13px] font-medium border border-[#e0e0e0] bg-white text-[#1d1d1f] hover:bg-[#f5f5f7] disabled:opacity-40 disabled:pointer-events-none transition"
    >
      Berikutnya &rarr;
    </button>
  `;const a=r.querySelector("#btn-prev-page"),d=r.querySelector("#btn-next-page");a&&!s&&a.addEventListener("click",()=>{i>1&&(i--,o())}),d&&!n&&d.addEventListener("click",()=>{i<e.last_page&&(i++,o())})}async function o(){const e=++l;try{h.classList.remove("hidden"),y.classList.add("hidden"),L.classList.add("hidden");const t=new URLSearchParams;b.trim()&&t.append("search",b.trim()),u!=="Semua"&&t.append("aura",u),f!=="Semua"&&t.append("type",f),i>1&&t.append("page",String(i));const s=`/api/media${t.toString()?"?"+t.toString():""}`,n=await fetch(s,{headers:{Accept:"application/json"}});if(e!==l)return;if(!n.ok)throw new Error(`HTTP Error: ${n.status}`);const a=await H(n),d=a&&Array.isArray(a.data)?a.data:[];d.length===0?(p.innerHTML="",L.classList.remove("hidden"),r&&r.classList.add("hidden")):(p.innerHTML=d.map(_).join(""),k(a.meta,a.links))}catch(t){if(e!==l)return;console.error("Failed to fetch media from REST API:",t),p.innerHTML="",y.classList.remove("hidden"),r&&r.classList.add("hidden")}finally{e===l&&h.classList.add("hidden")}}p.addEventListener("click",async e=>{const t=e.target.closest(".btn-add-collection");if(!t)return;const s=t.dataset.mediaId,n=t.dataset.mediaTitle,a=t.innerHTML;t.disabled=!0,t.innerHTML='<span class="inline-block animate-spin w-3 h-3 border-2 border-white border-t-transparent rounded-full"></span>';try{await M(s,n)}finally{t.disabled=!1,t.innerHTML=a}});v.addEventListener("input",()=>{clearTimeout(x),x=setTimeout(()=>{b=v.value,i=1,o()},300)});E.forEach(e=>{e.addEventListener("click",()=>{u=e.dataset.aura,E.forEach(t=>{t.classList.remove(...$),t.classList.add(...t===e?m:g)}),i=1,o()})});w.forEach(e=>{e.addEventListener("click",()=>{f=e.dataset.type,w.forEach(t=>{t.classList.remove(...$),t.classList.add(...t===e?m:g)}),i=1,o()})});S&&S.addEventListener("click",()=>{o()});window.addEventListener("flipplay:user-changed",A);A();o();
