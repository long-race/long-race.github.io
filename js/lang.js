// Languages. Texts stand in the code in Ukrainian; $t looks them up in lang-en.js or lang-ru.js.
// $t('text') or $t`text ${value}`; in the tables {0} is the first value and {0|trip|trips} the word that suits its number.
'use strict';
const LNAME={uk:'Українська',en:'English',ru:'Русский'},
LUK={'{0} місць для водіїв':'{0} {0|місце|місця|місць} для водіїв'},
// the player's choice, then the address (?lang=en), then an old career (it was in Ukrainian), then the browser
LANG=(()=>{const ok=l=>Object.hasOwn(LNAME,l)?l:'';let a='',b='',old=0;try{a=ok(new URLSearchParams(location.search).get('lang')||'');b=ok(localStorage.getItem('dovhyi-reis-lang')||'');old=!!localStorage.getItem('dovhyi-reis-2')}catch(_){}
 if(a){try{localStorage.setItem('dovhyi-reis-lang',a)}catch(_){}return a}if(b)return b;if(old)return'uk';
 const l=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'']).map(s=>String(s).slice(0,2).toLowerCase());let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(_){}
 return l.includes('uk')||/^Europe\/(Kiev|Kyiv)$/.test(z)?'uk':l.find(s=>s==='en'||s==='ru')||'en'})(),
LDICT=LANG==='en'?LEN:LANG==='ru'?LRU:LUK,LMISS=new Set(),LPART=new Map(),LCALL=new Map(),LOC={uk:'uk-UA',en:'en-GB',ru:'ru-RU'}[LANG];
const lform=(v,f)=>{const n=Math.abs(parseFloat(String(v).replace(/[\s\u00a0\u202f]/g,'').replace(',',LANG==='en'?'':'.')));if(LANG==='en')return f[n===1?0:1];if(n%1)return f[1];const a=n%10,b=n%100;return f[a===1&&b!==11?0:a>1&&a<5&&(b<12||b>14)?1:2]};
const lpart=k=>{let p=LPART.get(k);if(!p){let s=LDICT[k];if(s===undefined){if(LANG!=='uk'&&/[А-яІіЇїЄєҐґ]/.test(k))LMISS.add(k);s=k.replace(/#\w+$/,'')}p=s.split(/\{(\d+(?:\|[^{}]*)?)\}/).map((t,i)=>{if(!(i%2))return t;const[n,...f]=t.split('|');return f.length?[+n,f]:+n});LPART.set(k,p)}return p};
function $t(s,...v){let k=s;if(typeof s!=='string'){k=LCALL.get(s);if(k===undefined){k=s.reduce((a,t,i)=>a+'{'+(i-1)+'}'+t);LCALL.set(s,k)}}const p=lpart(k);if(p.length===1)return p[0];let r='';for(const q of p)r+=typeof q==='string'?q:typeof q==='number'?v[q]:lform(v[q[0]],q[1]);return r}
// a name that is kept in Ukrainian (in the career, for signs) and translated where it is shown
const $k=s=>s;
// back from the shown name to the Ukrainian one, so that a career does not depend on the language
let LBACK=null;const $u=s=>{if(LANG==='uk')return s;if(!LBACK){LBACK=new Map();for(const k in LDICT)if(!LBACK.has(LDICT[k]))LBACK.set(LDICT[k],k)}return LBACK.get(s)||s};
// decimal comma
const $dc=s=>LANG==='en'?String(s):String(s).replace('.',',');
const setLang=l=>{try{localStorage.setItem('dovhyi-reis-lang',l)}catch(_){}if(typeof Game!=='undefined'&&Game.s)Game.save();const u=new URL(location.href);u.searchParams.delete('lang');try{const q=new URL(u);history.replaceState(null,'',q)}catch(_){}location.reload()};
// the page itself
document.documentElement.lang=LANG;if(LANG!=='uk'){document.title=$t('Довгий рейс');const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);for(let n;n=w.nextNode();){const t=n.data.trim();if(t&&/[А-яІіЇїЄєҐґ]/.test(t))n.data=n.data.replace(t,()=>$t(t))}for(const e of document.querySelectorAll('[aria-label]'))e.setAttribute('aria-label',$t(e.getAttribute('aria-label')))}
