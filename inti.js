// galat terakhir disimpan di ingatan saja, hanya ikut terkirim bila pengguna mengirim pesan
const galatT=[];addEventListener('error',e=>e.message&&!/^(chrome|moz|safari-web)-extension:/.test(e.filename||'')&&galatT.push(`${e.message} @${(e.filename||'').split('/').pop()}:${e.lineno}`.slice(0,200)));addEventListener('unhandledrejection',e=>galatT.push(String(e.reason?.message||e.reason).slice(0,200)));
// Inti: penyimpanan, navigasi, ikon, waktu shalat, kalender Hijriah
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {surah:SURAH,halaman:HALAMAN,juz:JUZ,kota:KOTA,hijri:HJ}=QDATA.meta;
const DI_CLAUDE=!!window.claude;

// ---- simpanan di peramban ----
const KUNCI='quran-harian-1';
// Android melaporkan tinggi bilah atas dan bawah supaya halaman bisa memenuhi layar
window.insetA=(a,b,x=0,y=0,w=0)=>{const e=document.documentElement,r=e.style;r.setProperty('--sat',a+'px');r.setProperty('--sab',b+'px');
  // pulau diletakkan di bilah atas, sejajar pulau bawaan ponsel. Bila lubang kamera di tengah, tulisannya disembunyikan
  const t=x>0&&Math.abs(x-innerWidth/2)<innerWidth*.08;r.setProperty('--pcy',(t&&y>8?y:Math.max(17,a/2+2))+'px');e.classList.toggle('pulauA',a>=20);e.classList.toggle('takik',t)};if(window.BakdaAndroid?.tepi)insetA(...BakdaAndroid.tepi().split(',').map(Number));
const S=Object.assign({busana:'lk',catat:{},ingat:{nyala:true,menit:10,suara:true,notif:false},baca:{},tAyat:20,utang:0,tema:'auto',kenal:false,kota:'Kota Jakarta Pusat',lok:null,mark:[],last:null,arab:30,lat:true,arti:true,kata:false,tutup:false,qari:0,koreksi:0,tasbih:{},ibadah:{},zakat:{},target:30,skor:{b:0,n:0}},(()=>{try{return JSON.parse(localStorage.getItem(KUNCI)||window.BakdaAndroid?.titipan?.()||'{}')||{}}catch{return{}}})());
const BHS=['en','ms'].includes(S.bahasa)?S.bahasa:'id',LOK={id:'id-ID',en:'en-GB',ms:'ms-MY'}[BHS],PJ=BHS==='en'?':':'.',KM=BHS==='id'?',':'.';   // bahasa, format tanggal, pemisah jam, koma desimal
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(S))}catch{}if(!simpan.diam)simpan.k?.()};

// ---- muat berkas data ----
const antre={};
const muatAsli=(kunci,berkas)=>QDATA[kunci]?Promise.resolve(QDATA[kunci]):antre[kunci]??=new Promise((ya,tidak)=>{
  const s=document.createElement('script');s.src='data/'+(berkas||kunci)+'.js';
  s.onload=()=>QDATA[kunci]?ya(QDATA[kunci]):tidak(Error(kunci));
  s.onerror=()=>{delete antre[kunci];s.remove();tidak(Error('Data gagal dimuat'))};
  document.head.append(s)});
const sudahL={},muat=(kunci,berkas)=>BHS==='id'?muatAsli(kunci,berkas):sudahL[kunci]??=Promise.all([muatAsli(kunci,berkas),siapB]).then(([d])=>KAM&&lapisK[kunci]?lapisK[kunci](d):d).catch(e=>{delete sudahL[kunci];throw e});

// ---- tema putih / hitam ----
const akar=document.documentElement;let temaAsli=akar.dataset.theme;
const temaKini=()=>S.tema!=='auto'?S.tema:(akar.dataset.theme?akar.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches)?'hitam':'putih';
const temaMau=()=>S.tema==='auto'?temaAsli:S.tema==='hitam'?'dark':'light';
function terapkanTema(){const m=temaMau();if(m)akar.dataset.theme=m;else akar.removeAttribute('data-theme');gambarTombolTema()}
const gambarTombolTema=()=>{const b=$('#tombolTema');if(!b)return;const h=temaKini()==='hitam';b.innerHTML=ikp(h?'matahari':'bulan');b.setAttribute('aria-label',h?'Ganti ke tampilan putih':'Ganti ke tampilan hitam')};
new MutationObserver(()=>{if(S.tema==='auto')temaAsli=akar.dataset.theme;else if(akar.dataset.theme!==temaMau()){temaAsli=akar.dataset.theme;akar.dataset.theme=temaMau()}gambarTombolTema()}).observe(akar,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>gambarTombolTema());
let jamPesan;const pesan=t=>{const p=$('#pesan');p.textContent=t;p.classList.add('on');clearTimeout(jamPesan);jamPesan=setTimeout(()=>p.classList.remove('on'),2600)};
const salin=async t=>{try{await navigator.clipboard.writeText(t);pesan('Tersalin')}catch{pesan('Penyalinan ditolak peramban')}};

// ---- ikon ----
const IK={
rumah:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',buku:'M12 6C9.500 4 6 3.500 3 4v15c3-.5 6.500 0 9 2 2.500-2 6-2.500 9-2V4c-3-.5-6.500 0-9 2zM12 6v15',masjid:'M3 21h18M5 21v-8h14v8M5 13c0-4 5-5 7-9 2 4 7 5 7 9M12 4V2M10 21v-4a2 2 0 014 0v4',
tangan:'M8 21c-3-2-5-5-5-9l1-6 2 .5V12M16 21c3-2 5-5 5-9l-1-6-2 .5V12M6 12l5 3v6M18 12l-5 3v6',kisi:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',suara:'M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6M18.500 6a8 8 0 010 12',
matahari:'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',gulir:'M6 3h12v18H6zM9 8h6M9 12h6M9 16h4',bintang:'M12 2l3 7 7 .5-5.500 4.500 2 7L12 17l-6.500 4 2-7L2 9.500 9 9z',
kompas:'M12 2a10 10 0 100 20 10 10 0 000-20zM15.500 8.500l-2 5-5 2 2-5z',kalender:'M4 5h16v16H4zM4 10h16M8 2v5M16 2v5',koin:'M12 3a9 9 0 100 18 9 9 0 000-18zM9 15h6M9 9h6M12 6v12',tasbih:'M10.5 2.5a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0zM15.4 4.6a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0zM17.5 9.5a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0zM15.4 14.4a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0zM10.5 16.5a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0zM5.6 14.4a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0zM3.5 9.5a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0zM5.6 4.6a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0zM12 18v2.500M10 22.500l2-2 2 2',
otak:'M9 3a4 4 0 00-4 4 4 4 0 00-1 7 4 4 0 005 6 3 3 0 003-3V6a3 3 0 00-3-3zM15 3a4 4 0 014 4 4 4 0 011 7 4 4 0 01-5 6 3 3 0 01-3-3',obrol:'M4 4h16v12H9l-5 5zM8 9h8M8 12h5',cek:'M4 4h16v16H4zM8 12l3 3 5-6',orang:'M12 3a3 3 0 100 6 3 3 0 000-6zM5 21c0-6 3-9 7-9s7 3 7 9',
layar:'M3 4h18v13H3zM8 21h8M12 17v4',markah:'M6 3h12v18l-6-4-6 4z',putar:'M7 4l13 8-13 8z',jeda:'M7 4v16M17 4v16',maju:'M5 4l10 8-10 8zM19 4v16',mundur:'M19 4L9 12l10 8zM5 4v16',salin:'M8 8h12v12H8zM4 16V4h12',x:'M5 5l14 14M19 5L5 19',cari:'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5',pin:'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zM12 7a2 2 0 100 4 2 2 0 000-4z',info:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 11v6M12 7v.5',atur:'M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4'};
Object.assign(IK,{fajar:'M3 19h18M6 15a6 6 0 0112 0M12 3v3M4 8l2 1.500M20 8l-2 1.500',senja:'M3 19h18M6 15a6 6 0 0112 0M12 2v6M9.500 5.500L12 8l2.500-2.500',bulan:'M20 14A8.500 8.500 0 1110 4a7 7 0 0010 10z',awan:'M8 9a4 4 0 017-2M11.500 2v1.500M5 4.500l1 1M18 4.500l-1 1M7 19h10a4 4 0 000-8 5 5 0 00-9.500 1A3.500 3.500 0 007 19z',balik:'M14.500 5L7.500 12l7 7',panah:'M7 17L17 7M9 7h8v8',bawah:'M6 9l6 6 6-6',naik:'M6 15l6-6 6 6',
prumah:'M12 3l9 6.700L18 20H6L3 9.700z',pmasjid:'M12 1.500v2M12 4.500c1 2.800 5 3.600 5 7H7c0-3.400 4-4.200 5-7zM5.500 12h13v8.500h-4.200V17a2.300 2.300 0 00-4.600 0v3.500H5.500zM2.500 8v12.500M21.500 8v12.500',pdoa:'M10.800 20.500V14L8 10.200V5a1.400 1.400 0 00-2.800 0L3.500 12v3l4 5.500zM13.200 20.500V14l2.800-3.800V5a1.400 1.400 0 012.800 0l1.700 7v3l-4 5.500z',pkisi:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',tempat:'M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7z',jam:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 7v5l3 2',daftar:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01'});
IK.surat='M3.500 6h17v12h-17zM4 6.800l8 6 8-6';IK.centang='M5 12.500l4.500 4.500L19 7.500';IK.tanya='M12 3a9 9 0 100 18 9 9 0 000-18zM9.500 9.700a2.500 2.500 0 114 2.100c-.9.600-1.500 1.100-1.500 2.200M12 16.800v.2';IK.unduh='M12 4v11M7 10.500l5 5 5-5M4.500 19.500h15';IK.baru='M12 3l1.900 5.100L19 10l-5.100 1.900L12 17l-1.900-5.100L5 10l5.100-1.900zM18.500 15.500l.8 2.200 2.200.8-2.200.8-.8 2.200-.8-2.200-2.200-.8 2.200-.8z';IK.dunia='M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c2.500 2.600 3.700 5.600 3.700 9s-1.200 6.400-3.700 9c-2.500-2.600-3.700-5.600-3.700-9S9.500 5.600 12 3z';IK.pbuku='M11 6.200C8.800 4.600 6 4 3 4.300V18.500c3-.3 5.800.3 8 1.900zM13 6.200C15.200 4.600 18 4 21 4.300V18.500c-3-.3-5.800.3-8 1.900z';IK.tigaT='M3.500 12a1.500 1.500 0 103 0 1.500 1.500 0 10-3 0zM10.500 12a1.500 1.500 0 103 0 1.500 1.500 0 10-3 0zM17.500 12a1.500 1.500 0 103 0 1.500 1.500 0 10-3 0z';IK.pena='M4 20l1-5L16 4l4 4L9 19zM13 7l4 4';IK.gambar='M4 4h16v16H4zM4 16l5-5 4 4 3-3 4 4M15 8.500h.01';IK.tambah='M12 5v14M5 12h14';IK.kurang='M5 12h14';IK.lentera='M12 2v2M9 4h6M8 8l1-4h6l1 4zM8 8l-1 10h10L16 8M6 21h12M12 11v4';IK.tetes='M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11zM9 14a3 3 0 003 3';IK.kafan='M7 3h10l3 6-3 12H7L4 9zM5.500 8h13M7 15h10M12 3v5';IK.ulang='M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3';
const ikp=n=>`<svg class="i pd" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;
const ik=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;

// ---- lokasi dan waktu ----
const kotaKini=()=>S.lok||(KOTA.find(k=>k[0]===S.kota)||KOTA.find(k=>k[0]==='Kota Jakarta Pusat'));
const zona=z=>({7:'WIB',8:'WITA',9:'WIT'}[z]||'UTC'+(z<0?'':'+')+z);
const kini=()=>new Date(Date.now()+kotaKini()[3]*36e5);            // baca dengan getUTC*
const hariIni=()=>{const d=kini();return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())};
const iso=t=>new Date(t).toISOString().slice(0,10);
const HARI=864e5;
const fTgl=(t,o={weekday:'long',day:'numeric',month:'long',year:'numeric'})=>new Intl.DateTimeFormat(LOK,{...o,timeZone:'UTC'}).format(t);
const jam=m=>{m=((Math.round(m)%1440)+1440)%1440;return String(m/60|0).padStart(2,'0')+PJ+String(m%60).padStart(2,'0')};

// Kriteria Kemenag: Subuh -20°, Isya -18°, Ashar bayangan 1x, Dhuha 4,5°, ihtiyat 2 menit, imsak 10 menit sebelum Subuh
const cache={};
function waktu(t,[nama,lat,lon,z]=kotaKini()){
  const kunci=t+'|'+lat+'|'+lon+'|'+z;if(cache[kunci])return cache[kunci];
  const r=Math.PI/180,sin=x=>Math.sin(x*r),cos=x=>Math.cos(x*r);
  const surya=j=>{                                              // j = jam setempat
    const D=t/HARI-10957.5+(j-z)/24,g=357.529+.98560028*D,q=280.459+.98564736*D,L=q+1.915*sin(g)+.02*sin(2*g),e=23.439-36e-8*D;
    const ra=Math.atan2(cos(e)*sin(L),cos(L))/r/15;let eq=q/15-ra;eq-=24*Math.round(eq/24);
    return{d:Math.asin(sin(e)*sin(L))/r,siang:12+z-lon/15-eq}};
  const cariSudut=(sudut,arah,j)=>{for(let i=0;i<3;i++){const{d,siang}=surya(j),a=typeof sudut==='function'?sudut(d):sudut;
    const c=(sin(a)-sin(lat)*sin(d))/(cos(lat)*cos(d));if(Math.abs(c)>1)return NaN;j=siang+arah*Math.acos(c)/r/15}return j};
  const u=x=>Math.ceil(x*60-1e-6);
  const subuh=u(cariSudut(-20,-1,5))+2,terbit=Math.floor(cariSudut(-.95,-1,6)*60)-2;
  const w={imsak:subuh-10,subuh,terbit,dhuha:u(cariSudut(4.5,-1,7))+2,dzuhur:u(surya(12).siang)+2,
    ashar:u(cariSudut(d=>Math.atan(1/(1+Math.tan(Math.abs(lat-d)*r)))/r,1,15))+2,maghrib:u(cariSudut(-.95,1,18))+2,isya:u(cariSudut(-18,1,19))+2};
  return cache[kunci]=w}
const NAMAW={imsak:'Imsak',subuh:'Subuh',terbit:'Terbit',dhuha:'Dhuha',dzuhur:'Dzuhur',ashar:'Ashar',maghrib:'Maghrib',isya:'Isya'};
const LIMA=['subuh','dzuhur','ashar','maghrib','isya'];
function berikut(){const d=kini(),m=d.getUTCHours()*60+d.getUTCMinutes()+d.getUTCSeconds()/60,t=hariIni(),w=waktu(t);
  for(const k of LIMA)if(w[k]>m)return{k,menit:w[k],sisa:w[k]-m,m,w};
  const b=waktu(t+HARI);return{k:'subuh',menit:b.subuh,sisa:b.subuh+1440-m,m,w}}

// ---- kalender Hijriah (hisab kriteria MABIMS, tabel di meta.js) ----
const BLN=['Muharam','Safar','Rabiulawal','Rabiulakhir','Jumadilawal','Jumadilakhir','Rajab','Syakban','Ramadan','Syawal','Zulkaidah','Zulhijah'];
const AWAL=HJ.bulan.map(x=>Date.parse(x+'T00:00Z'));
function hijri(t){t+=S.koreksi*HARI;let i=AWAL.length-1;while(i>=0&&AWAL[i]>t)i--;
  if(i<0||i===AWAL.length-1){const p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric',year:'numeric',timeZone:'UTC'}).formatToParts(t),g=k=>parseInt(p.find(x=>x.type===k).value);return{h:g('day'),b:g('month')-1,t:g('year')}}
  return{h:(t-AWAL[i])/HARI+1,b:i%12,t:HJ.awal+(i/12|0)}}
const fHijri=t=>{const x=hijri(t);return`${x.h} ${BLN[x.b]} ${x.t} H`};
const dariHijri=(thn,b,h)=>{const a=AWAL[(thn-HJ.awal)*12+b];return a===undefined?null:a+(h-1-S.koreksi)*HARI};
function cariHijri(b,h,sejak=hariIni()){const y=hijri(sejak).t;for(const t of[y,y+1]){const x=dariHijri(t,b,h);if(x!==null&&x>=sejak)return x}return null}

// ---- dialog ----
const dlg=$('#dlg');
const buka=(judul,isi)=>{dlg.innerHTML=`<div class="dkepala"><h2>${esc(judul)}</h2><button class="tutup" data-a="tutup" aria-label="Tutup">${ik('x')}</button></div>${isi}`;dlg.open||dlg.showModal()};
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

// ---- aksi & halaman (diisi berkas lain) ----
const AKSI={tutup:()=>dlg.close()},HAL={},MASUKAN={};
let detak=null;                                                 // dipanggil tiap detik oleh halaman yang butuh
