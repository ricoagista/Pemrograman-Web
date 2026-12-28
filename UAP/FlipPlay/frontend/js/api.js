import { safeParseJson } from './app.js';
const TOKEN_KEY='flipplay_jwt', ROLE_KEY='flipplay_role', USER_KEY='flipplay_user';
const baseUrl=window.APP_CONFIG?.API_BASE_URL||`${location.protocol}//${location.hostname}:8000`;
export const getToken=()=>localStorage.getItem(TOKEN_KEY);
export const getStoredUser=()=>{try{return JSON.parse(localStorage.getItem(USER_KEY)||'null')}catch{return null}};
export const saveSession=(token,user)=>{localStorage.setItem(TOKEN_KEY,token);localStorage.setItem(ROLE_KEY,user?.role||'user');localStorage.setItem(USER_KEY,JSON.stringify(user))};
export const clearSession=()=>{localStorage.removeItem(TOKEN_KEY);localStorage.removeItem(ROLE_KEY);localStorage.removeItem(USER_KEY)};
export const validationErrors=e=>e?.payload?.errors||{};
function handleExpiredSession(){clearSession();sessionStorage.setItem('flipplay_message','Sesi berakhir, silakan login kembali');if(!location.pathname.endsWith('/login.html'))location.href='login.html'}
export async function apiFetch(endpoint,options={}){const headers=new Headers(options.headers||{});headers.set('Accept','application/json');if(!(options.body instanceof FormData)&&!headers.has('Content-Type'))headers.set('Content-Type','application/json');const token=getToken();if(token)headers.set('Authorization',`Bearer ${token}`);const response=await fetch(`${baseUrl}${endpoint}`,{...options,headers});const payload=await safeParseJson(response);if(response.status===401&&!endpoint.includes('/auth/login'))handleExpiredSession();if(!response.ok){const error=new Error(payload?.message||`Request gagal (${response.status})`);error.status=response.status;error.payload=payload;throw error}return payload}
export function showApiError(error,target){if(!target)return;target.textContent=error.status===403?'Anda tidak punya akses ke fitur ini':error.status===422?'Periksa kembali input yang ditandai.':error.message||'Terjadi kesalahan jaringan.';target.classList.remove('hidden')}
