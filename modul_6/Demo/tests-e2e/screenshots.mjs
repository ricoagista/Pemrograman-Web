import { chromium } from 'playwright';
import fs from 'fs';
const base='http://127.0.0.1:8000';
const pages=['home','media/1','login','register','collection','creator-studio','missing-page'];
const widths=[360,768,1280];
for(const phase of ['before','after']){for(const width of widths){for(const name of pages){const browser=await chromium.launch({headless:true});const page=await browser.newPage({viewport:{width,height:900}});await page.goto(`${base}/${name}`,{waitUntil:'networkidle'}).catch(()=>{});await page.screenshot({path:`tests-e2e/screenshots/${phase}/${name.replaceAll('/','-')}-${width}.png`,fullPage:true});await browser.close()}}}