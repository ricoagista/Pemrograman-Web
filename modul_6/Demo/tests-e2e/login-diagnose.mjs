import { chromium } from 'playwright';
const b=await chromium.launch(); const p=await b.newPage();
p.on('console',m=>console.log('CONSOLE',m.type(),m.text())); p.on('pageerror',e=>console.log('PAGEERROR',e.message));
p.on('request',r=>{if(r.url().includes(':8000'))console.log('REQUEST',r.method(),r.url(),JSON.stringify(r.headers()))});
p.on('response',async r=>{if(r.url().includes(':8000'))console.log('RESPONSE',r.status(),r.url(),r.headers()['access-control-allow-origin']||'NO-CORS')});
p.on('requestfailed',r=>console.log('FAILED',r.url(),r.failure()?.errorText));
await p.goto('http://127.0.0.1:5173/login.html'); await p.fill('[name=email]','rico@flipplay.test'); await p.fill('[name=password]','password'); await p.click('button[type=submit]'); await p.waitForTimeout(3000); console.log('URL',p.url()); console.log('LS',await p.evaluate(()=>Object.fromEntries(['flipplay_jwt','flipplay_role','flipplay_user'].map(k=>[k,localStorage.getItem(k)])))); console.log('ERROR',await p.locator('#form-error').textContent()); await b.close();
