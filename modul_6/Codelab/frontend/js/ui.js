function $(id){return document.getElementById(id)}
function showAlert(text,type='error'){const el=$('message');if(!el)return;el.textContent=text;el.className=`alert ${type}`;el.hidden=!text}
function renderFieldErrors(errors){Object.entries(errors||{}).forEach(([field,messages])=>{const el=$(`${field}Error`);if(el)el.textContent=messages[0]})}
function requireAuth(){if(!getToken()){location.href='login.html';return false}return true}
async function initNavbar(){const user=getStoredUser();const status=$('sessionStatus');const role=$('roleStatus');if(status)status.textContent=user?`Halo, ${user.name}`:'Belum login';if(role)role.textContent=user?.role||'';document.querySelectorAll('[data-admin]').forEach(el=>{el.hidden=user?.role!=='admin'});const logout=$('logout');if(logout)logout.addEventListener('click',async()=>{try{await apiFetch('/auth/logout',{method:'POST'})}catch{}finally{clearSession();location.href='login.html'}});if(getToken())try{const result=await apiFetch('/auth/me');if(result.user){saveSession(getToken(),result.user);if(status)status.textContent=`Halo, ${result.user.name}`}}catch(error){if(error.status===401)location.href='login.html'}}
function bindFormErrors(form){form.querySelectorAll('input').forEach(input=>input.addEventListener('input',()=>{const el=$(`${input.id}Error`);if(el)el.textContent=''}))}
document.addEventListener('DOMContentLoaded',initNavbar);
