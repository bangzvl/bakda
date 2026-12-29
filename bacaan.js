// Bacaan dengan suara: teks Arab, latin, dan arti. Kata yang sedang dibaca menyala mengikuti suaranya.
const petaB=new Map();let jmlB=0;
const muatB=()=>muat('bacasuara').then(B=>{QDATA.dsuara??={};for(const t in B)if(!petaB.has(t)){const id='baca-'+jmlB++;petaB.set(t,id);QDATA.dsuara[id]=B[t]}return B});
const krk=t=>{let n=0;return t.split(/(\s+)/).map(k=>/[\u0621-\u064a]/.test(k)?`<span class="kt" data-k="${n++}">${esc(k)}</span>`:esc(k)).join('')};
const asalS={komputer:'Suara komputer',manusia:'Suara orang, rekaman Hisnul Muslim','Al-Husary':'Suara Mahmoud Khalil Al-Husary'};
const bacaS=(ar,lat,arti,src='',o={})=>{const id=petaB.get(ar),s=id&&QDATA.dsuara[id];return`<div class="bcn"${id?` data-kt="${id}"`:''}>${o.j?`<b class="rbj">${esc(o.j)}</b>`:''}<p class="ar" lang="ar">${id?krk(ar):esc(ar)}</p>${lat?`<p class="lat">${esc(lat)}</p>`:''}<p class="arti">${esc(rapi(arti))}</p>${src?`<p class="src">${esc(src)}</p>`:''}${id?`<div class="rbk"><button class="rbm" data-a="bunyiD:${id}" data-bs="${id}" data-j="${esc(o.j||'bacaan')}"><span class="bi">${ikp('putar')}</span><span class="rbt">Dengarkan</span></button><button class="rbl" data-a="pelanB" aria-pressed="${bunyi_.laju<1}">Pelan</button><small>${asalS[s[3]]}</small></div>`:''}</div>`};
AKSI.pelanB=()=>{bunyi_.laju=bunyi_.laju<1?1:.7;bunyi_.a.playbackRate=bunyi_.laju;$$('.rbl').forEach(b=>b.setAttribute('aria-pressed',bunyi_.laju<1))};
{const maju=bunyi_.maju,segar=bunyi_.segar,henti=bunyi_.berhenti,doa=bunyi_.doa;let el=null,ki=-1;
bunyi_.maju=function(){maju.call(this);const D=this.id&&QDATA.dsuara?.[this.id],W=D?.[4];const e=W?$(`[data-kt="${this.id}"]`):null;if(!e){if(el){$$('.kt.ny,.kt.sd').forEach(x=>x.classList.remove('ny','sd'));el=null;ki=-1}return}
  const t=this.a.currentTime-this.s,i=this.muat_?-1:W.findLastIndex(w=>w<=t+.08);if(e!==el||i!==ki){if(e!==el)$$('.kt.ny,.kt.sd').forEach(x=>x.classList.remove('ny','sd'));el=e;ki=i;$$('.kt',e).forEach((k,n)=>{k.classList.toggle('ny',n===i);k.classList.toggle('sd',n<i)})}};
bunyi_.segar=function(){segar.call(this);$$('.bcn[data-kt]').forEach(e=>{const s=e.dataset.kt===this.id;e.classList.toggle('bny',s);const t=$('.rbt',e);if(t)t.textContent=s&&this.jalan?'Jeda':'Dengarkan'})};
bunyi_.doa=function(id,antre){return doa.call(this,id,antre).then(()=>{if(petaB.size&&String(id).startsWith('baca-'))this.a.playbackRate=this.laju})};
bunyi_.berhenti=function(){henti.call(this);PG.tunggu='';$$('.kt.ny,.kt.sd').forEach(x=>x.classList.remove('ny','sd'));el=null;ki=-1}}
// peraga gerakan shalat dengan suara: gerakan berikutnya menunggu bacaan selesai
S.suaraPg??=true;
AKSI.suaraPg=()=>{S.suaraPg=!S.suaraPg;simpan();if(!S.suaraPg&&bunyi_.id)bunyi_.berhenti();PG.teks();if(PG.main){clearTimeout(PG.t);PG.t=setTimeout(()=>PG.ke(PG.i+1),1800)}};
const arabPg=x=>{const b=x.b!==undefined?QDATA.konten?.shalat.bacaan[x.b]:null;return x.bc?.[0]||b?.[1]||(x.n==='Berdiri dan niat'?PG.opt?.niat?.[0]:'')||''};
PG.bicara=function(){const id=S.suaraPg&&petaB.get(arabPg(this.L[this.i]));if(!id)return false;this.tunggu=id;bunyi_.ulang=false;bunyi_.id='';bunyi_.doa(id);clearTimeout(this.t);this.t=setTimeout(()=>{if(this.main&&this.tunggu===id&&!bunyi_.jalan)this.ke(this.i+1)},(QDATA.dsuara[id][2]/bunyi_.laju+9)*1000);return true};
