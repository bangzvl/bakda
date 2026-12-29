// Al-Qur'an: daftar, pencarian, pembaca, tafsir, markah, murottal, hafalan, tanya
const QARI=[['Mishary Rashid Alafasy','Alafasy_128kbps','alafasy'],['Abdurrahman As-Sudais','Abdurrahmaan_As-Sudais_192kbps','sudais'],['Saad Al-Ghamdi','Ghamadi_40kbps','ghamadi'],['Mahmoud Khalil Al-Husary','Husary_128kbps','husary'],['Abdul Basit Abdus Samad','Abdul_Basit_Murattal_192kbps','basit'],['Muhammad Siddiq Al-Minshawi','Minshawy_Murattal_128kbps','minshawi'],['Maher Al-Muaiqly','MaherAlMuaiqly128kbps','muaiqly'],['Yasser Ad-Dussary','Yasser_Ad-Dussary_128kbps','dussary']];
const tiga=n=>String(n).padStart(3,'0');
const nama=s=>SURAH[s-1][1];
const kaki=t=>esc(t).replace(/([^\s\d(:\-/;#])(\d{1,4})\)/g,'$1<sup>$2</sup>');    // nomor catatan kaki Kemenag
const polos=t=>t.replace(/([^\s\d(:\-/;#])(\d{1,4})\)/g,'$1');
const angka=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const ayat=()=>muat('ayat');
const gundul=t=>t.normalize('NFKD').replace(/[^\u0621-\u064a ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ');
const lurus=t=>t.normalize('NFD').replace(/[\u0300-\u036f‘’'`\-]/g,'').toLowerCase();

const barisSurah=s=>`<a class="sr" href="#surah-${s[0]}"><span class="gel">${s[0]}</span><span><b>${esc(s[1])}</b><small>${esc(s[3])} • ${s[4]} ayat</small></span><span class="ar">${s[2]}</span></a>`;
let tabQ='surah',saring='semua';
const kartuL=()=>{if(!S.last)return'';const[s,a]=S.last,x=SURAH[s-1],n=x[4],t=QDATA.ayat?.[s]?.[a-1]?.[0];return`<article class="lnj"><svg class="lnm" viewBox="0 0 200 170" aria-hidden="true"><g fill="none" stroke="#fff">${[92,72,52].map(r=>`<rect x="${120-r*.7071}" y="${85-r*.7071}" width="${r*1.4142}" height="${r*1.4142}"/><rect x="${120-r*.7071}" y="${85-r*.7071}" width="${r*1.4142}" height="${r*1.4142}" transform="rotate(45 120 85)"/>`).join('')}</g></svg>
  <div class="lna"><span class="lnn">${s}</span><div><small>Lanjutkan membaca</small><h2><a href="#surah-${s}-${a}">${esc(x[1])}</a></h2></div><span class="ar" lang="ar">${x[2]}</span></div>${t?`<p class="ar lnt" lang="ar">${esc(t)}</p>`:''}
  <div class="lnp"><span class="lj"><i style="width:${a/n*100}%"></i></span><span class="num">Ayat ${a} dari ${n}</span></div><div class="lnb"><a class="tmb" href="#surah-${s}-${a}">${ik('buku')}Baca</a><button class="tmb dua" data-a="putarS:${s}:${a}">${ikp('putar')}<span>Dengarkan</span></button></div></article>`};
HAL.quran=async()=>{if(S.last)await ayat();
  const isi={
    surah:()=>`<div class="baris" style="margin-bottom:10px"><label for="saring">Tampilkan</label><select id="saring" style="width:auto">${[['semua','Semua, urutan mushaf'],['makk','Makkiyah'],['mada','Madaniyah'],['turun','Semua, urutan turun']].map(x=>`<option value="${x[0]}"${x[0]===saring?' selected':''}>${x[1]}</option>`).join('')}</select></div>
      <div class="surahs">${SURAH.filter(s=>saring==='makk'?s[5]:saring==='mada'?!s[5]:1).sort((a,b)=>saring==='turun'?a[7]-b[7]:a[0]-b[0]).map(barisSurah).join('')}</div>`,
    juz:()=>`<div class="surahs">${JUZ.map(([s,a],i)=>`<a class="sr" href="#juz-${i+1}"><span class="gel">${i+1}</span><span><b>Juz ${i+1}</b><small>Mulai ${esc(nama(s))} ayat ${a}</small></span><span></span></a>`).join('')}</div>`,
    halaman:()=>`<p>Mushaf 604 halaman. Isi nomor halaman, atau buka halaman pertama tiap juz.</p><form data-f="keHal" class="baris"><input id="noHal" type="number" min="1" max="604" placeholder="1 sampai 604" style="width:180px" aria-label="Nomor halaman"><button class="tmb">Buka halaman</button></form>
      <div class="pil" style="flex-wrap:wrap;margin-top:18px">${JUZ.map(([s,a],i)=>`<a href="#hal-${halDari(s,a)}">Juz ${i+1}</a>`).join('')}</div>`,
    markah:()=>(S.mark.length?`<div class="surahs">${S.mark.map(k=>{const[s,a]=k.split(':');return`<a class="sr" href="#surah-${s}-${a}"><span class="gel">${a}</span><span><b>${esc(nama(s))}</b><small>Ayat ${a}</small></span><span class="ar">${SURAH[s-1][2]}</span></a>`}).join('')}</div>`:'<p>Belum ada ayat yang ditandai. Buka surah, lalu ketuk ikon markah pada ayat yang ingin disimpan.</p>')+daftarCat()};
  return`<div class="isi"><h1>Al-Qur'an</h1>
  <div class="cari">${ik('cari')}<input id="cariQ" type="search" placeholder="Cari surah atau kata" aria-label="Cari di Al-Qur'an" autocomplete="off"></div>
  <div id="hasilQ"></div><div id="isiQ">${kartuL()}
  <div class="pil" role="group" aria-label="Kelompok">${[['surah','Surah'],['juz','Juz'],['halaman','Halaman'],['markah',`Tersimpan (${S.mark.length+Object.keys(S.catat).length})`]].map(x=>`<button data-a="tabQ:${x[0]}" aria-pressed="${tabQ===x[0]}">${x[1]}</button>`).join('')}</div>${isi[tabQ]()}</div></div>`};
AKSI.tabQ=t=>{tabQ=t;gambar(1)};
MASUKAN.saring=v=>{saring=v;gambar(1)};
AKSI.keHal=()=>{const n=+$('#noHal').value;if(n>=1&&n<=604)location.hash='hal-'+n;else pesan('Nomor halaman 1 sampai 604')};
const halDari=(s,a)=>{let i=HALAMAN.findIndex(([x,y])=>x>s||(x===s&&y>a));return i<0?604:i};

// ---- pencarian ----
let indeks;
async function cari(q,batas=60){
  const A=await ayat();q=q.trim();if(!q)return{surah:[],ayat:[],n:0};
  const u=lurus(q).replace(/[^a-z0-9: ]/g,''),rapat=u.replace(/^(surat|surah|qs)\s+/,'').trim();
  const m=rapat.match(/^(.*?)[\s:]*(\d+)$/)||[];let sr=[];
  const cocok=t=>SURAH.filter(s=>{const n=lurus(s[1]).replace(/ /g,''),k=t.replace(/ /g,'');return k.length>1&&(n.includes(k)||n.replace(/^(al|an|ar|as|asy|at|az|ad)/,'').startsWith(k))});
  const p=q.match(/^(\d{1,3})\s*[:.\s]\s*(\d{1,3})$/);
  if(p&&A[p[1]]?.[p[2]-1])return{surah:[],ayat:[[+p[1],+p[2]]],n:1};
  if(/^\d+$/.test(q)&&SURAH[q-1])return{surah:[SURAH[q-1]],ayat:[],n:0};
  if(m[1]){const c=cocok(m[1].trim());const tepat=c.find(s=>A[s[0]][m[2]-1]);if(tepat)return{surah:[tepat],ayat:[[tepat[0],+m[2]]],n:1}}
  sr=cocok(rapat);
  indeks??=SURAH.flatMap(s=>A[s[0]].map((v,i)=>[s[0],i+1,lurus(polos(v[2])),lurus(v[1]),gundul(v[0])]));
  const ar=/[\u0600-\u06ff]/.test(q),kata=ar?[gundul(q).trim()]:lurus(q).split(/\s+/).filter(Boolean);
  if(!kata.length||kata.every(k=>k.length<2))return{surah:sr,ayat:[],n:0};
  const h=indeks.filter(r=>ar?r[4].includes(kata[0]):kata.every(k=>r[2].includes(k))||r[3].includes(kata.join(' ')));
  return{surah:sr,ayat:h.slice(0,batas).map(r=>[r[0],r[1]]),n:h.length}}
const sorot=(t,q)=>{const k=q.split(/\s+/).filter(x=>x.length>1).map(x=>esc(x).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));return k.length?t.replace(new RegExp('('+k.join('|')+')(?![^<]*>)','gi'),'<mark>$1</mark>'):t};
let noCari=0,tunggu;
MASUKAN.cariQ=v=>{clearTimeout(tunggu);tunggu=setTimeout(async()=>{const id=++noCari,H=$('#hasilQ');$('#isiQ').hidden=!!v.trim();if(!v.trim()){H.innerHTML='';return}
  H.innerHTML='<p class="ket">Mencari…</p>';const[r,A]=await Promise.all([cari(v),ayatTema()]);if(id!==noCari||!$('#hasilQ'))return;
  H.innerHTML=(r.surah.length?`<div class="surahs">${r.surah.map(barisSurah).join('')}</div>`:'')+temaCari(v)+(r.n?`<p class="ket" style="margin-top:16px">${r.n} ayat ditemukan${r.n>r.ayat.length?`, ${r.ayat.length} pertama ditampilkan`:''}</p>`:'')+r.ayat.map(([s,a])=>kartuAyat(A,s,a,v)).join('')||'<p>Tidak ditemukan. Coba kata lain, misalnya "sabar" atau "sedekah".</p>'},250)};
const kartuAyat=(A,s,a,q='')=>{const v=A[s][a-1];return`<div class="kutip"><p class="ar" lang="ar">${esc(v[0])}</p><p class="arti">${sorot(kaki(v[2]),q)}</p><a href="#surah-${s}-${a}">QS ${esc(nama(s))} ayat ${a}</a></div>`};

// ---- pembaca ----
let baca=null;                                                   // {daftar:[[s,a]…], surah?}
const saklar=()=>`<div class="alat"><div class="pil" role="group" aria-label="Tampilan">
${[['lat','Latin'],['arti','Terjemahan'],['kata','Per kata'],['tutup','Uji hafalan']].map(([k,n])=>`<button data-a="saklar:${k}" aria-pressed="${!!S[k]}">${n}</button>`).join('')}
<button data-a="tajwid" aria-pressed="${S.tajwid}">Tajwid</button><button data-a="hurufD:-3" class="hf" aria-label="Kecilkan huruf Arab">A−</button><button data-a="hurufD:3" class="hf" aria-label="Besarkan huruf Arab">A+</button><button data-a="ukuran" aria-label="Tampilan bacaan">${ik('atur')}&nbsp;Tampilan</button></div></div><div class="isi sempit" style="padding-top:0;padding-bottom:0">${legenda()}</div>`;
AKSI.saklar=k=>{S[k]=!S[k];simpan();const y=scrollY;gambar(1).then(()=>scrollTo(0,y));if(k==='tutup'&&S.tutup)pesan('Ayat disamarkan. Ketuk ayat untuk melihatnya.')};
document.addEventListener('change',e=>{const k=e.target.dataset.s;if(k)AKSI.saklar(k)});
AKSI.ukuran=()=>{buka('Tampilan bacaan',`${[['lat','Latin','obrol','w1'],['arti','Terjemahan','buku','w2'],['kata','Arti per kata','kisi','w3'],['tutup','Uji hafalan','otak','w5']].map(([k,n,i,w])=>`<label class="cek"><span class="ub ${w}">${ik(i)}</span>${n}<input type="checkbox" role="switch" data-s="${k}"${S[k]?' checked':''}></label>`).join('')}<p></p><label for="uk" class="ukL"><span>Ukuran huruf Arab</span><b class="num" id="ukN">${S.arab}</b></label><input id="uk" type="range" min="22" max="56" value="${S.arab}"><p class="ar" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p><button class="brs" data-a="pilihQari" style="margin-top:16px"><span class="ub w2">${ik('suara')}</span><span class="t" style="text-align:left"><b>Qari murottal</b><small>${esc(QARI[S.qari][0])}</small></span>${ik('panah')}</button>`)};
MASUKAN.uk=v=>{S.arab=+v;simpan();$('#ukN').textContent=v;document.documentElement.style.setProperty('--arab',v+'px')};
// ikon bilah ayat: garis lembut dua warna (a = bidang tipis, sisanya garis)
const IKA={tafsir:'<path class="a" d="M12 6.800C10 5.300 7.300 4.800 4.200 5.100c-.4 0-.7.4-.7.800v10.900c0 .5.4.8.900.8 2.900-.200 5.500.300 7.600 1.700 2.100-1.400 4.700-1.900 7.600-1.700.5 0 .9-.3.9-.8V5.900c0-.4-.3-.8-.7-.8-3.100-.3-5.800.2-7.800 1.700z"/><path d="M12 6.800v12.300M6.500 9.200c1.100 0 2.100.2 3 .600M6.500 12.600c1.100 0 2.100.2 3 .6M17.500 9.200c-1.100 0-2.100.2-3 .6M17.500 12.600c-1.100 0-2.100.2-3 .6"/>',
kata:'<rect class="a" x="3.500" y="5" width="7.500" height="6" rx="2"/><rect class="a" x="13.500" y="5" width="7" height="6" rx="2"/><path d="M4 15h6.500M13.500 15H20M5.200 18.500h4M14.700 18.500h4"/>',
markah:'<path class="a" d="M6.500 5.700A2.200 2.200 0 018.700 3.500h6.600a2.200 2.200 0 012.200 2.200v13.600c0 .7-.8 1.100-1.400.7L12 17.200 7.900 20c-.6.400-1.400 0-1.400-.7z"/><path class="tb" d="M12 7.200v5M9.500 9.700h5"/><path class="ck" d="M9.400 9.900l1.900 1.900 3.400-3.700"/>',
lagi:'<circle class="p" cx="5.500" cy="12" r="1.700"/><circle class="p" cx="12" cy="12" r="1.700"/><circle class="p" cx="18.500" cy="12" r="1.700"/>'};
const ika=n=>`<svg class="i ia" viewBox="0 0 24 24" aria-hidden="true">${IKA[n]}</svg>`;
const noA=a=>`<span class="no"><svg viewBox="0 0 44 44" aria-hidden="true"><rect x="8.500" y="8.500" width="27" height="27" rx="5"/><rect x="8.500" y="8.500" width="27" height="27" rx="5" transform="rotate(45 22 22)"/></svg><b>${a}</b></span>`;
const ayatHtml=(A,s,a)=>{const v=A[s][a-1],k=s+':'+a;return`<article class="ay" id="a-${s}-${a}" data-k="${k}"><div class="atas">${noA(a)}${v[0].includes('۩')?'<span class="tag">Sajdah</span>':''}
<span class="ba"><button class="ik pt" data-a="putar:${k}" aria-label="Putar ayat ${a}">${ikp('putar')}</button><button class="ik" data-a="tafsir:${k}" aria-expanded="false" aria-label="Tafsir ayat ${a}">${ika('tafsir')}</button><button class="ik" data-a="kataAyat:${k}" aria-expanded="false" aria-label="Arti per kata ayat ${a}">${ika('kata')}</button>
<button class="ik" data-a="markah:${k}" aria-pressed="${S.mark.includes(k)}" aria-label="Tandai ayat ${a}">${ika('markah')}</button><button class="ik" data-a="lagi:${k}" aria-label="Pilihan lain ayat ${a}">${ika('lagi')}</button></span></div>
<p class="ar" lang="ar">${twj(v[0])}</p><div class="wKata"></div>${S.lat?`<p class="lat">${esc(v[1])}</p>`:''}${S.arti?`<p class="arti">${kaki(v[2])}</p>${v[5]?`<p class="ket">${esc(v[5])}</p>`:''}`:''}<div class="wCat">${catHtml(k)}</div><div class="wTaf"></div></article>`};
const ayatTema=()=>Promise.all([ayat(),muat('tema').catch(()=>{})]).then(x=>x[0]);
const bism='<p class="ar bism" lang="ar">بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>';
HAL.surah=async(s,a)=>{s=+s;const x=SURAH[s-1];if(!x)return HAL.quran();const A=await ayatTema();baca={surah:s,daftar:A[s].map((_,i)=>[s,i+1]),ke:a?[s,+a]:null};
  return`<div class="isi sempit" style="padding-bottom:0">${kepalaS(s,x,A[s])}</div>
  ${saklar()}<div class="isi sempit${S.tutup?' tutupi':''}" style="padding-top:0"><p class="baris" style="margin:14px 0 0"><label for="keAyat">Ke ayat</label><select id="keAyat" style="width:auto">${A[s].map((_,i)=>`<option${i+1==a?' selected':''}>${i+1}</option>`).join('')}</select></p>${s>1&&s!==9?bism:''}${A[s].map((_,i)=>temaHtml(s,i+1)+ayatHtml(A,s,i+1)).join('')}
  <div class="pindah">${s>1?`<a class="tmb dua" href="#surah-${s-1}">${esc(nama(s-1))}</a>`:'<span></span>'}${s<114?`<a class="tmb dua" href="#surah-${s+1}">${esc(nama(s+1))}</a>`:''}</div></div>`};
MASUKAN.keAyat=v=>location.hash=`surah-${baca.surah}-${v}`;
HAL.juz=async j=>{j=+j;if(!JUZ[j-1])return HAL.quran();const A=await ayatTema(),d=[];for(const s of SURAH)A[s[0]].forEach((v,i)=>v[4]===j&&d.push([s[0],i+1]));baca={daftar:d};
  return`<div class="isi sempit" style="padding-bottom:4px"><div class="kc" style="padding:20px"><h1>Juz ${j}</h1><p style="margin:6px 0 0">${esc(nama(d[0][0]))} ayat ${d[0][1]} sampai ${esc(nama(d.at(-1)[0]))} ayat ${d.at(-1)[1]}</p></div></div>${saklar()}<div class="isi sempit${S.tutup?' tutupi':''}">${d.map(([s,a])=>(a===1?`<h2 style="margin-top:30px">${esc(nama(s))}</h2>${s>1&&s!==9?bism:''}`:'')+temaHtml(s,a)+ayatHtml(A,s,a)).join('')}<div class="pindah">${j>1?`<a class="tmb dua" href="#juz-${j-1}">Juz ${j-1}</a>`:'<span></span>'}${j<30?`<a class="tmb dua" href="#juz-${j+1}">Juz ${j+1}</a>`:''}</div></div>`};
HAL.hal=async h=>{h=+h;if(!HALAMAN[h-1])return HAL.quran();const A=await ayat(),d=[];const awal=HALAMAN[h-1],akhir=HALAMAN[h]||[115,1];
  for(let s=awal[0],a=awal[1];s<akhir[0]||(s===akhir[0]&&a<akhir[1]);){if(!A[s])break;d.push([s,a]);if(++a>A[s].length){s++;a=1}}
  baca={daftar:d};S.last=d[0];simpan();let o='',b=false;for(const[s,a]of d){if(a===1){if(b)o+='</p>';o+=`<h2 style="text-align:center;margin:20px 0 0">${esc(nama(s))}</h2>${s>1&&s!==9?bism:''}<p class="ar mushaf" lang="ar">`;b=true}else if(!b){o+='<p class="ar mushaf" lang="ar">';b=true}o+=`<span id="a-${s}-${a}" data-k="${s}:${a}">${twj(A[s][a-1][0])}</span> <span class="n">﴿${angka(a)}﴾</span> `}
  const nav=`<div class="pindah">${h>1?`<a class="tmb dua" href="#hal-${h-1}">Halaman ${h-1}</a>`:'<span></span>'}${h<604?`<a class="tmb" href="#hal-${h+1}">Halaman ${h+1}</a>`:''}</div>`;
  return`<div class="isi sempit"><div class="baris" style="justify-content:space-between"><h1 style="font-size:28px">Halaman ${h}</h1><span class="ket">Juz ${A[d[0][0]][d[0][1]-1][4]}</span></div><div class="baris" style="margin-top:10px"><button class="tmb dua" data-a="putarS:${d[0].join(':')}">${ikp('putar')}<span>Putar</span></button><button class="tmb dua" data-a="ukuran">${ik('atur')}Huruf</button><a class="tmb dua" href="#surah-${d[0].join('-')}">Mode terjemah</a></div>${o}</p>${nav}<p class="ket" style="margin-top:16px">Pembagian halaman mengikuti mushaf 604 halaman. Susunan baris menyesuaikan lebar layar.</p></div>`};

AKSI.markah=k=>{const i=S.mark.indexOf(k);i<0?S.mark.unshift(k):S.mark.splice(i,1);simpan();$$(`[data-a="markah:${k}"]`).forEach(b=>b.setAttribute('aria-pressed',i<0));pesan(i<0?'Ayat ditandai':'Tanda dihapus')};
AKSI.salinAyat=async k=>{const[s,a]=k.split(':'),v=(await ayat())[s][a-1];salin(`${v[0]}\n\n${polos(v[2])}\n(QS ${nama(s)} ${s}:${a})`)};
const par=t=>esc(t).split(/\n+/).filter(x=>x.trim()).map(p=>`<p>${p}</p>`).join('');
const ambilTafsir=async(s,a)=>{const j=(await ayat())[s][a-1][4];return(await muat('tafsir'+j,'tafsir/'+j))[s+':'+a]};
AKSI.tafsir=async k=>{const[s,a]=k.split(':'),w=$(`#a-${s}-${a} .wTaf`);const tb=$(`[data-a="tafsir:${k}"]`);if(w.innerHTML){w.innerHTML='';tb?.setAttribute('aria-expanded',false);return}tb?.setAttribute('aria-expanded',true);w.innerHTML='<p class="ket">Memuat tafsir…</p>';
  try{const t=await ambilTafsir(s,a);w.innerHTML=`<div class="taf">${tagID()}<h3>Tafsir ringkas</h3>${par(t[0])}${t[2]?`<h3>Asbabun nuzul</h3>${par(t[2])}`:''}<details><summary>Tafsir lengkap (tahlili)</summary>${par(t[1])}</details><p class="ket" style="margin:12px 0 0">Kementerian Agama RI</p></div>`}catch{w.innerHTML='<p>Tafsir gagal dimuat. Periksa koneksi, lalu ketuk lagi.</p>'}};
async function isiKata(el){const w=$('.wKata',el);if(!w||w.dataset.ok)return;w.dataset.ok=1;const k=el.dataset.k,[s,a]=k.split(':'),j=(await ayat())[s][a-1][4];
  try{const d=(await muat('kata'+j,'kata/'+j))[k];$(`[data-a="kataAyat:${k}"]`)?.setAttribute('aria-expanded',true);w.innerHTML=`${tagID()}<div class="kk">${d.map(x=>`<span><span class="ar" lang="ar">${esc(x[0])}</span><small>${esc(x[1])}</small></span>`).join('')}</div>`}catch{delete w.dataset.ok;pesan('Data per kata gagal dimuat')}}
AKSI.kataAyat=k=>{const el=$('#a-'+k.replace(':','-')),w=$('.wKata',el);if(w.dataset.ok){delete w.dataset.ok;w.innerHTML='';$(`[data-a="kataAyat:${k}"]`)?.setAttribute('aria-expanded',false)}else isiKata(el)};
let mataAyat;
function setelahBaca(){                                          // posisi terakhir, per kata, lompat ke ayat
  mataAyat?.disconnect();const el=$$('.ay');if(!el.length)return;
  if(baca?.ke){const t=$(`#a-${baca.ke.join('-')}`);let n=0;const pas=()=>{if(!t?.isConnected)return;t.scrollIntoView();if(++n<8)requestAnimationFrame(pas)};pas();t?.classList.add('aktif');setTimeout(()=>t?.classList.remove('aktif'),2500);baca.ke=null}
  mataAyat=new IntersectionObserver(es=>{for(const e of es){catatLihat(e.target.dataset.k,e.isIntersecting);if(e.isIntersecting){if(S.kata)isiKata(e.target);const[s,a]=e.target.dataset.k.split(':').map(Number);if(e.boundingClientRect.top<innerHeight*.6){S.last=[s,a];simpan()}}}},{rootMargin:'-120px 0px -30% 0px'});
  el.forEach(x=>mataAyat.observe(x))}
document.addEventListener('click',e=>{const a=e.target.closest('.tutupi .ay');if(a&&!e.target.closest('button,a,summary'))a.classList.toggle('lihat')});

// ---- latihan hafalan ----
let soal=null,mode='sambung',ruang='30';
const acak=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
async function buatSoal(){const A=await ayat();const R=ruang==='semua'?SURAH:ruang.startsWith('s')?[SURAH[ruang.slice(1)-1]]:SURAH.filter(s=>A[s[0]][0][4]>=+ruang&&s[0]>1);
  const pool=R.flatMap(s=>A[s[0]].map((_,i)=>[s[0],i+1])),pilih=a=>a[Math.random()*a.length|0],T=([s,a])=>A[s][a-1][0],kunci=x=>gundul(T(x)).replace(/ /g,'');
  if(mode==='tebak'){const q=pilih(pool.filter(x=>T(x).length>14)),o=new Set([q[0]]);while(o.size<4)o.add(pilih(R.length>5?R:SURAH)[0]);
    // ayat yang berulang di surah lain tidak dipakai agar jawabannya tunggal
    if(pool.some(x=>x[0]!==q[0]&&o.has(x[0])&&kunci(x)===kunci(q)))return buatSoal();soal={tanya:'Ayat ini ada di surah apa?',ar:T(q),opsi:acak([...o]).map(s=>({t:nama(s),b:s===q[0]})),q}}
  else{const c=pool.filter(([s,a])=>a<A[s].length);const q=pilih(c),b=[q[0],q[1]+1],lihat=new Set([kunci(b)]),o=[b];
    let dekat=acak(A[q[0]].map((_,i)=>[q[0],i+1]).filter(x=>x[1]!==q[1]&&x[1]!==b[1]));if(dekat.length<3)dekat=dekat.concat(acak(SURAH.slice(77).flatMap(s=>A[s[0]].map((_,i)=>[s[0],i+1]))));
    for(const x of dekat){if(o.length===4)break;if(!lihat.has(kunci(x))){lihat.add(kunci(x));o.push(x)}}
    soal={tanya:'Apa lanjutan ayat ini?',ar:T(q),opsi:acak(o).map(x=>mode==='arti'?{t:polos(A[x[0]][x[1]-1][2]),b:x===b}:{ar:T(x),b:x===b}),q}}}
HAL.hafalan=async()=>{if(!soal)await buatSoal();const j=soal.jawab!==undefined;return`<div class="isi sempit"><h1>Latihan hafalan</h1>
<div class="pil" style="margin-top:16px">${[['sambung','Sambung ayat'],['arti','Sambung lewat arti'],['tebak','Tebak surah']].map(x=>`<button data-a="modeH:${x[0]}" aria-pressed="${mode===x[0]}">${x[1]}</button>`).join('')}</div>
<label for="ruang">Cakupan</label><select id="ruang" style="margin:6px 0 20px">${[['30','Juz 30'],['29','Juz 29 dan 30'],['semua','Seluruh Al-Qur\'an'],...SURAH.filter(s=>s[4]>3).map(s=>['s'+s[0],s[1]])].map(x=>`<option value="${x[0]}"${ruang===x[0]?' selected':''}>${esc(x[1])}</option>`).join('')}</select>
<h2>${soal.tanya}</h2><p class="ar" lang="ar">${esc(soal.ar)}</p><div class="opsi">${soal.opsi.map((o,i)=>`<button data-a="jawab:${i}" class="${j?(o.b?'b':i===soal.jawab?'s':''):''}"${j?' disabled':''}>${o.ar?`<span class="ar" lang="ar">${esc(o.ar)}</span>`:esc(o.t)}</button>`).join('')}</div>
${j?`<p><b>${soal.opsi[soal.jawab].b?'Benar.':'Belum tepat.'}</b> Soal dari <a href="#surah-${soal.q.join('-')}">${esc(nama(soal.q[0]))} ayat ${soal.q[1]}</a>.</p><button class="tmb" data-a="soalBaru">Soal berikutnya</button>`:''}
<p class="ket" style="margin-top:20px">Skor tersimpan: ${S.skor.b} benar dari ${S.skor.n} soal. <button data-a="resetSkor" style="text-decoration:underline;min-height:44px">Mulai dari nol</button></p></div>`};
AKSI.modeH=async m=>{mode=m;soal=null;gambar(1)};MASUKAN.ruang=v=>{ruang=v;soal=null;gambar(1)};AKSI.soalBaru=()=>{soal=null;gambar(1)};AKSI.resetSkor=()=>{S.skor={b:0,n:0};simpan();gambar(1)};
AKSI.jawab=i=>{soal.jawab=+i;S.skor.n++;if(soal.opsi[i].b)S.skor.b++;simpan();gambar(1)};

// ---- tanya jawab (Claude) ----
const obrolan=[];let tanyaJalan=false,sample;
const siapTanya=DI_CLAUDE?window.claude.use('sample').then(x=>sample=x).catch(()=>null):Promise.resolve(null);
const ATURAN=`Kamu asisten belajar Al-Qur'an dalam bahasa Indonesia untuk pembaca umum.
- Untuk setiap klaim tentang isi Al-Qur'an, cari ayatnya dulu dengan alat cari_ayat atau baca_ayat. Jangan menyebut ayat yang belum kamu baca lewat alat.
- Rujuk ayat dengan format [s:a], misalnya [2:255]. Aplikasi menampilkan teks Arab dan terjemahannya sendiri, jadi jangan menuliskan teks Arab atau mengutip panjang.
- Jangan mengarang hadis. Bila menyebut hadis, katakan perlu dicek ke kitab hadis.
- Pada perkara khilafiyah, sebutkan pendapat yang ada secara adil. Untuk fatwa atau masalah pribadi, sarankan bertanya kepada ulama.
- Bila tidak ada ayat yang langsung membahas, katakan begitu. Jawab ringkas, tanpa markdown, paling banyak 4 ayat.`;
const alat=[{name:'cari_ayat',description:'Cari ayat berdasarkan kata dalam terjemahan Indonesia. Gunakan 1-2 kata kunci.',inputSchema:{type:'object',properties:{kata:{type:'string'}},required:['kata']},execute:async({kata})=>{const A=await ayat(),r=await cari(String(kata),15);return{jumlah:r.n,ayat:r.ayat.map(([s,a])=>({ref:s+':'+a,surah:nama(s),arti:polos(A[s][a-1][2])}))}}},
{name:'baca_ayat',description:'Baca terjemahan dan tafsir ringkas satu ayat.',inputSchema:{type:'object',properties:{surah:{type:'integer'},ayat:{type:'integer'}},required:['surah','ayat']},execute:async({surah,ayat:n})=>{const v=(await ayat())[surah]?.[n-1];if(!v)throw Error('Ayat tidak ada');const t=await ambilTafsir(surah,n);return{ref:surah+':'+n,surah:nama(surah),arti:polos(v[2]),tafsir:t[0].slice(0,1500)}}}];
function jawabHtml(t){const A=QDATA.ayat;const kartu=[];const isi=esc(t).replace(/\[(\d{1,3}):(\d{1,3})\]/g,(m,s,a)=>{if(!A?.[s]?.[a-1])return'';if(!kartu.some(k=>k[0]===s&&k[1]===a))kartu.push([s,a]);return`<a href="#surah-${s}-${a}">QS ${esc(nama(s))}: ${a}</a>`});return`<div class="dia">${isi}</div>${kartu.map(([s,a])=>kartuAyat(A,+s,+a)).join('')}`}
HAL.tanya=async()=>{await Promise.race([siapTanya,new Promise(r=>setTimeout(r,2500))]);return`<div class="isi sempit"><h1>Tanya Al-Qur'an</h1><p style="margin-top:10px">Ajukan pertanyaan, lalu dapatkan jawaban dengan rujukan ayat yang bisa dibuka. Jawaban dibuat AI dan bisa keliru. Ini bukan fatwa.</p>
${sample?`${obrolan.length?'':`<div class="pil" style="flex-wrap:wrap">${['Ayat tentang sabar saat diuji','Apa kata Al-Qur\'an tentang orang tua?','Ayat tentang rezeki','Bagaimana adab berutang?'].map(q=>`<button data-a="contoh:${esc(q)}">${esc(q)}</button>`).join('')}</div>`}
<div class="obrol" id="obrol">${obrolan.map(o=>o.role==='user'?`<div class="aku">${esc(o.content)}</div>`:jawabHtml(o.content)).join('')}</div><form data-f="kirim" class="kolom"><label for="tny">Pertanyaan Anda</label><textarea id="tny" rows="3" maxlength="1500"></textarea><button class="tmb">Tanyakan</button></form>`
:`<div class="taf"><p>${DI_CLAUDE?'Tanya jawab belum tersedia di tampilan ini. Muat ulang halaman, atau buka dengan akun Claude Anda.':'Fitur ini hanya berjalan pada versi yang dibuka di Claude, karena memerlukan layanan AI.'}</p><p>Anda tetap bisa <a href="#quran">mencari ayat menurut kata</a>.</p></div>`}</div>`};
AKSI.contoh=q=>{$('#tny').value=q;AKSI.kirim()};
AKSI.kirim=async()=>{const q=$('#tny').value.trim();if(!q||tanyaJalan)return;tanyaJalan=true;await ayat().catch(()=>{});obrolan.push({role:'user',content:q});$('#tny').value='';
  $('#obrol').insertAdjacentHTML('beforeend',`<div class="aku">${esc(q)}</div><div id="tulis"><p class="ket">Mencari ayat…</p></div>`);
  const riwayat=obrolan.slice(-8).map(o=>({...o}));while(riwayat[0].role!=='user')riwayat.shift();riwayat[0].content=ATURAN+(BHS==='id'?'':`\n- Jawab dalam bahasa ${BHS==='en'?'Inggris':'Melayu'}.`)+'\n\nPertanyaan:\n'+riwayat[0].content;
  try{const r=await sample(riwayat,{tools:alat,modelTier:'default',onText:({text})=>{const t=$('#tulis');if(t&&text)t.innerHTML=jawabHtml(text)}});obrolan.push({role:'assistant',content:r.text});const t=$('#tulis');if(t){t.innerHTML=jawabHtml(r.text);t.removeAttribute('id')}}
  catch(e){obrolan.pop();const t=$('#tulis');if(t){t.innerHTML=`<p>${e?.code==='rate_limited'?'Batas pemakaian tercapai. Coba lagi beberapa saat lagi.':e?.code==='not_granted'?'Izin memakai Claude belum diberikan, jadi pertanyaan tidak dikirim.':'Jawaban gagal dimuat. Silakan coba lagi.'}</p>`;t.removeAttribute('id')}if($('#tny'))$('#tny').value=q}
  tanyaJalan=false};
