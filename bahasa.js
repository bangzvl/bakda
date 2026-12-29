// Bahasa: Indonesia (asli), Inggris, dan Melayu. Kode ditulis dalam bahasa Indonesia, lalu teks di layar
// diterjemahkan lewat kamus data/bhs/en.js atau ms.js tepat sebelum tampil.
const NAMAB={id:['Indonesia','Bahasa Indonesia'],en:['English','Inggris'],ms:['Melayu','Bahasa Melayu']};
let KAM=null;const singgah=new Map(),TEKS=new WeakMap();
const T=s=>{if(!KAM||typeof s!=='string')return s;const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),t=m[2].replace(/\s+/g,' ');if(!t||!/[A-Za-z]/.test(t))return s;const h=terjemah(t);return h===t?s:m[1]+h+m[3]};
function terjemah(t,dalam=0){const k=KAM.u[t];if(k!==undefined)return k;if(singgah.has(t))return singgah.get(t);let h=t;
  if(t.length<420)for(const[re,arah,inti]of KAM.pola){if(!t.includes(inti))continue;const m=t.match(re);if(!m)continue;h=arah.map((x,i)=>i%2?(dalam<3?isiT(m[x],dalam+1):m[x]):x).join('');break}
  if(singgah.size>4000)singgah.clear();singgah.set(t,h);return h}
const isiT=(x,d)=>{const m=x.match(/^(\s*)([\s\S]*?)(\s*)$/);return m[2]&&/[A-Za-z]/.test(m[2])?m[1]+terjemah(m[2],d)+m[3]:x};
const siapkanK=K=>{const esc_=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');K.pola=Object.keys(K.u).filter(k=>k.includes('{}')).map(k=>{const b=k.split('{}'),v=K.u[k];let n=0;const arah=v.split(/(\{\d?\})/).map((x,i)=>i%2?(x[1]==='}'?++n:+x[1]):x);
    return[new RegExp('^'+b.map(esc_).join('([\\s\\S]+?)')+'$'),arah,b.reduce((a,c)=>c.length>a.length?c:a,''),b.join('').length]}).sort((a,b)=>b[3]-a[3]);KAM=K};
const LEWATI='script,style,textarea,[lang=ar],.ar,.lat,.ctn,.aku,[data-asli]',ATR=['aria-label','placeholder','title','alt'];
const teksN=n=>{const v=n.nodeValue;if(!v||TEKS.get(n)===v||!/[A-Za-z]/.test(v))return;const p=n.parentElement;if(!p||p.closest(LEWATI))return;const h=T(v);if(h!==v){TEKS.set(n,h);n.nodeValue=h}};
const atrE=e=>{for(const a of ATR){const v=e.getAttribute(a);if(!v)continue;const h=T(v);if(h!==v&&e.dataset['t'+a[0]]!==v){e.dataset['t'+a[0]]=h;e.setAttribute(a,h)}}};
const artikan=akarE=>{if(!KAM)return;if(akarE.nodeType===3)return teksN(akarE);if(akarE.nodeType!==1)return;atrE(akarE);akarE.querySelectorAll('[aria-label],[placeholder],[title],[alt]').forEach(atrE);const w=document.createTreeWalker(akarE,4);let n;while(n=w.nextNode())teksN(n)};
const lapisK={ayat:async d=>{const t=await muatAsli('ayat-'+BHS,'bhs/ayat-'+BHS);for(const s in t)t[s].forEach((x,i)=>{const v=d[s]?.[i];if(v){v[2]=x;v[5]=''}});return d},
  tema:d=>{for(const k in d)delete d[k];return d},
  konten:d=>{const K=KAM.konten;for(const p in K){const j=p.split('.');let o=d;for(const x of j.slice(0,-1))o=o?.[x];if(o)o[j.at(-1)]=K[p]}return d},
  kisah:d=>{for(const n in KAM.kisah)KAM.kisah[n].forEach((b,i)=>{const x=d[n]?.[i];if(x){x[0]=b[0];const p=x.findIndex(q=>Array.isArray(q)&&typeof q[0]==='string');x[p]=b[1]}});return d},
  panduan:d=>{for(const k in KAM.panduan)if(d[k])d[k][2]=KAM.panduan[k];return d}};
const siapB=BHS==='id'?Promise.resolve():muatAsli('bhs-'+BHS,'bhs/'+BHS).then(K=>{siapkanK(K);SURAH.forEach((s,i)=>s[3]=K.surah[i]);akar.lang=BHS;artikan(document.body);
  new MutationObserver(L=>{for(const m of L)if(m.type==='childList')m.addedNodes.forEach(artikan);else if(m.type==='characterData')teksN(m.target);else atrE(m.target)}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATR})}).catch(()=>{pesan('Bahasa gagal dimuat, memakai bahasa Indonesia')});
const tagID=()=>BHS==='id'?'':'<span class="tagI">Dalam bahasa Indonesia</span>';
const pilihB=()=>`<div class="bhs" role="radiogroup" aria-label="Pilih bahasa">${Object.entries(NAMAB).map(([k,n])=>`<button role="radio" aria-checked="${BHS===k}" data-a="bahasa:${k}" data-asli><b>${n[0]}</b></button>`).join('')}</div>`;
AKSI.bahasa=k=>{if(k===BHS||!NAMAB[k])return;S.bahasa=k;simpan();try{sessionStorage.setItem('bakda-bahasa','1')}catch{}location.reload()};
