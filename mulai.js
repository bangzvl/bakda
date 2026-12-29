// Navigasi dan penanganan kejadian
const MENU=[['beranda','prumah','Beranda'],['shalat','pmasjid','Shalat'],['quran','pbuku',"Al-Qur'an"],['doa','pdoa','Doa'],['lainnya','pkisi','Lainnya']];
const KEL={quran:'Baca',surah:'Surah',juz:'Juz',hal:'Mushaf',murottal:'Dengarkan',shalat:'Shalat',imsakiyah:'Shalat',mushaf:'Mushaf',tajwid:'Tajwid',hijaiyah:'Hijaiyah',kiblat:'Shalat',masjid:'Shalat',panduan:'Shalat',doa:'Bacaan',dzikir:'Bacaan',hadis:'Bacaan',asma:'Bacaan',tahlil:'Bacaan',lainnya:'Menu',akun:'Akun',sumber:'Tentang',pembaruan:'Tentang',android:'Android'};
let langkah=0;AKSI.balik=()=>langkah>0?(langkah-=2,history.back()):location.hash='beranda';
const MENUATAS=[['quran',"Al-Qur'an"],['murottal','Murottal'],['shalat','Jadwal shalat'],['doa','Doa'],['dzikir','Dzikir'],['lainnya','Semua fitur']];
const INDUK={panduan:'shalat',tuntunan:'shalat',sunnah:'shalat',wudhu:'shalat',jenazah:'shalat',adzan:'shalat',syarat:'shalat',surah:'quran',juz:'quran',hal:'quran',imsakiyah:'shalat',kiblat:'shalat',masjid:'shalat',mushaf:'quran',tajwid:'quran',hijaiyah:'quran'};
// ikon menu: garis saat diam, berisi dua warna saat aktif (a = bidang, g = garis, d = rincian)
const NAVP={beranda:'<path class="a g" d="M4 10.600c0-.8.300-1.500.900-2l5.600-4.700a2.300 2.300 0 013 0l5.600 4.700c.6.500.9 1.200.9 2V18a2.500 2.500 0 01-2.500 2.500h-11A2.500 2.500 0 014 18z"/><path class="d" d="M9.500 20.300v-4a2.500 2.500 0 015 0v4"/>',
shalat:'<path class="a g" d="M5.800 20.500v-6.700c0-4 4.700-4.900 6.200-8.300 1.500 3.400 6.200 4.300 6.200 8.300v6.700z"/><path class="g" d="M12 5.300V2.800M2.800 20.500v-9.200M21.200 20.500v-9.200M2.800 20.500h18.400"/><path class="d" d="M9.800 20.300v-3a2.200 2.200 0 014.400 0v3"/>',
quran:'<path class="a g" d="M12 6.300C9.900 4.700 6.900 4.100 3.700 4.500c-.5.100-.9.500-.9 1v11.100c0 .6.500 1 1.100 1 3-.300 5.800.300 8.100 1.900 2.300-1.600 5.100-2.200 8.100-1.900.6 0 1.100-.4 1.100-1V5.500c0-.5-.4-.9-.9-1-3.200-.4-6.200.200-8.300 1.800z"/><path class="d" d="M12 6.300v13M6 8.700c1.200 0 2.200.200 3.200.7M18 8.700c-1.200 0-2.200.200-3.200.7M6 12.300c1.200 0 2.200.200 3.200.7M18 12.300c-1.200 0-2.200.200-3.200.7"/>',
doa:'<path class="a g" d="M11 21v-5.200c0-1.300-.500-2.400-1.400-3.300L7.900 10.800V5.900a1.300 1.300 0 00-2.600-.2L3.700 12.500c-.300 1.600.1 3.100 1.100 4.300L6.800 19.200V21zM13 21v-5.200c0-1.300.5-2.400 1.400-3.300l1.700-1.700V5.900a1.300 1.300 0 012.600-.2l1.600 6.800c.3 1.600-.1 3.100-1.100 4.300l-2 2.400V21z"/><path class="g k" d="M12 2.800v2.600M9.700 4.300l.9 1.700M14.300 4.300l-.9 1.700"/>',
lainnya:'<g class="a g"><rect x="3.800" y="3.800" width="7" height="7" rx="2.300"/><rect x="13.200" y="3.800" width="7" height="7" rx="3.500"/><rect x="3.800" y="13.200" width="7" height="7" rx="2.300"/><rect x="13.200" y="13.200" width="7" height="7" rx="2.300"/></g>'};
const navI=Object.fromEntries(Object.entries(NAVP).map(([k,p])=>[k,`<svg class="i nv" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`]));
// ---- menu kaca: gelembung digerakkan pegas, jadi mengalir mengikuti jari ----
const pasangMenu=(el,isi)=>{el.innerHTML='<span class="glb" aria-hidden="true"><i class="dm"></i><i class="ln"></i></span>'+isi;const g=$('.glb',el),dm=$('.dm',g),ln=$('.ln',g),L=$$('a',el),V=L.map(a=>$('svg',a));
  let x=0,v=0,w=60,s=0,vs=0,tx=0,tw=60,ts=0,raf=0,lalu=0,ada=false,seret=null;const diam=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  const pusat=i=>L[i].offsetLeft+L[i].offsetWidth/2;
  const lukis=()=>{const st=Math.min(.3,Math.abs(v)/2800);g.style.transform=`translate3d(${x.toFixed(2)}px,0,0) scale(${(1+st+.17*s).toFixed(4)},${(1-st*.42+.2*s).toFixed(4)})`;g.style.width=w.toFixed(1)+'px';dm.style.opacity=Math.max(0,1-s);ln.style.opacity=Math.min(1,Math.max(0,s));
    const c=x+w/2;V.forEach((e,i)=>{if(e){const p=Math.max(0,1-Math.abs(pusat(i)-c)/(w*.95));e.style.transform=`translateY(${(-2.5*s*p).toFixed(2)}px) scale(${(1+(.07+.2*s)*p*p).toFixed(3)})`}})};
  const langkahP=t=>{let dt=Math.min(.034,(t-lalu)/1000||.016);lalu=t;for(let n=0;n<4;n++){const h=dt/4,k=seret?620:230,c=seret?44:25;v+=(k*(tx-x)-c*v)*h;x+=v*h;vs+=(340*(ts-s)-26*vs)*h;s+=vs*h;w+=(tw-w)*Math.min(1,h*16)}
    lukis();if(Math.abs(tx-x)+Math.abs(v)/30+Math.abs(ts-s)*40+Math.abs(vs)+Math.abs(tw-w)>.12)raf=requestAnimationFrame(langkahP);else{x=tx;v=vs=0;s=ts;w=tw;lukis();raf=0}};
  const jalan=()=>{if(diam()){x=tx;w=tw;s=ts;v=vs=0;return lukis()}if(!raf){lalu=performance.now();raf=requestAnimationFrame(langkahP)}};
  const taruh=i=>{const a=L[i];g.classList.toggle('kosong',!a);if(!a){ada=false;return}tx=a.offsetLeft;tw=a.offsetWidth;if(!ada){x=tx;w=tw;v=0;ada=tw>0;lukis()}jalan()};
  const dekat=X=>L.reduce((m,a,i)=>{const r=a.getBoundingClientRect(),d=Math.abs(X-r.left-r.width/2);return d<m[0]?[d,i]:m},[1e9,0])[1],nyala=i=>L.forEach((a,j)=>a.classList.toggle('di',j===i));
  el.addEventListener('pointerdown',e=>{if(e.button)return;const i=dekat(e.clientX);seret={x:e.clientX,i,geser:false};try{el.setPointerCapture(e.pointerId)}catch{}el.classList.add('tekan');ts=1;taruh(i);nyala(i)});
  el.addEventListener('pointermove',e=>{if(!seret)return;if(Math.abs(e.clientX-seret.x)>5)seret.geser=true;if(!seret.geser)return;const r=el.getBoundingClientRect(),b=e.clientX-r.left-w/2,a0=L[0].offsetLeft,a1=L.at(-1).offsetLeft+L.at(-1).offsetWidth-w;tx=b<a0?a0-(a0-b)*.18:b>a1?a1+(b-a1)*.18:b;const i=dekat(e.clientX);tw=L[i].offsetWidth;if(i!==seret.i){seret.i=i;nyala(i);navigator.vibrate?.(6)}jalan()});
  const lepas=batal=>{if(!seret)return;const i=seret.i;seret=null;ts=0;el.classList.remove('tekan');nyala(-1);if(batal){el.tandai();return jalan()}taruh(i);const h=L[i].getAttribute('href');if(location.hash===h||(h==='#beranda'&&!location.hash))scrollTo({top:0,behavior:'smooth'});else setTimeout(()=>location.hash=h,60)};
  el.addEventListener('pointerup',()=>lepas());el.addEventListener('pointercancel',()=>lepas(true));
  el.addEventListener('click',e=>{if(e.detail)e.preventDefault()});el.addEventListener('dragstart',e=>e.preventDefault());
  el.tandai=k=>{if(k!==undefined)el.kunci=k;if(seret)return;const i=L.findIndex(a=>a.dataset.k===el.kunci);L.forEach((a,j)=>j===i?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));taruh(i)};
  addEventListener('resize',()=>{ada=false;el.tandai()})};
pasangMenu($('#tab'),MENU.map(([k,i,t])=>`<a href="#${k}" data-k="${k}">${navI[k]}<span>${t}</span></a>`).join(''));
pasangMenu($('#nav'),MENUATAS.map(([k,t])=>`<a href="#${k}" data-k="${k}">${t}</a>`).join(''));
document.fonts?.ready.then(()=>{$('#tab').tandai();$('#nav').tandai()});
const tandaiMenu=k=>{$('#tab').tandai(MENU.some(m=>m[0]===k)?k:'lainnya');$('#nav').tandai(MENUATAS.some(m=>m[0]===k)?k:k==='beranda'?'':'lainnya')};
let urut=0;
async function gambar(tetap){
  const id=++urut,[h,...arg]=(location.hash.slice(1)||'beranda').split('-'),n=HAL[h]?h:'beranda';
  detak=null;if(n!=='layar')$('#layar').hidden=true;if(!tetap&&dlg.open)dlg.close();
  const aktif=INDUK[n]||n;
  tandaiMenu(aktif);
  $('#kpl').innerHTML=n==='beranda'?`<a class="ava" href="#sumber" aria-label="Tentang Bakda">${logo()}</a><button class="salam" data-a="kota"><small>Assalamu'alaikum</small><b id="kotaH">${esc(kotaKini()[0])}</b></button>`:`<button class="bulat" data-a="balik" aria-label="Kembali">${ik('balik')}</button><span class="jdl">${KEL[n]||'Alat'}</span>`;
  const lambat=setTimeout(()=>{if(id===urut&&!tetap)$('#main').innerHTML='<p class="muat">Memuat…</p>'},200);
  await siapB;let isi;try{isi=await HAL[n](...arg)}catch(e){console.error(e);isi='<div class="isi"><h1>Halaman gagal dimuat</h1><p style="margin:12px 0">Periksa koneksi internet, lalu coba lagi.</p><button class="tmb" data-a="ulang">Coba lagi</button></div>'}
  clearTimeout(lambat);if(id!==urut)return;
  $('#main').innerHTML=isi+(n==='beranda'?`<footer><div class="baris" style="justify-content:space-between"><span>Bakda. Teks dan tafsir dari Kementerian Agama RI.</span><a href="#sumber">Sumber data</a></div></footer>`:'');
  const j=$('#main h1');if(j&&!['beranda','surah','juz','layar'].includes(n)){$('.jdl').textContent=j.textContent;j.classList.add('jdlHal')}
  $$('#main .pil').forEach(p=>{const e=$('[aria-pressed=true]',p);if(e&&p.scrollWidth>p.clientWidth)p.scrollLeft=e.offsetLeft-p.offsetLeft-p.clientWidth/2+e.offsetWidth/2});
  if(main_.jalan)main_.tandai(false);
  document.body.classList.remove('lekat');document.body.classList.toggle('diBeranda',n==='beranda');turun();document.body.classList.toggle('pakaiAlat',!!$('.alat'));lencana();segarPutar();
  if(!tetap){scrollTo(0,0);const u=$('#main').firstElementChild;if(u&&n!=='beranda'&&!TUTOR.jalan){u.classList.add('tampilH');u.addEventListener('animationend',e=>e.target===u&&u.classList.remove('tampilH'))}}
  if(['surah','juz'].includes(n))setelahBaca();if(n==='hal')setelahHal()}
AKSI.ulang=()=>gambar();
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const[a,...x]=b.dataset.a.split(':');
  if(['putar','tafsir','kataAyat','markah','salinAyat','lagi','catatan','hapusCat','gambarAyat','simpanGbr','ulangDari'].includes(a))AKSI[a](x.join(':'));else if(a==='contoh')AKSI.contoh(x.join(':'));else AKSI[a]?.(...x,b)});
document.addEventListener('submit',e=>{const f=e.target.dataset.f;if(f){e.preventDefault();AKSI[f]()}});
for(const j of['input','change'])document.addEventListener(j,e=>{const t=e.target;if(MASUKAN[t.id]&&(j==='change')===(t.tagName==='SELECT'))MASUKAN[t.id](t.value)});
document.addEventListener('keydown',e=>{const ketik=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  if(e.key==='Escape'&&!$('#layar').hidden)AKSI.tutupLayar();
  if(ketik)return;if(e.code==='Space'&&location.hash==='#tasbih'){e.preventDefault();AKSI.tsTambah()}
  if(e.key==='/'){e.preventDefault();if($('#cariQ'))$('#cariQ').focus();else{location.hash='quran';setTimeout(()=>$('#cariQ')?.focus(),200)}}});
addEventListener('hashchange',()=>{langkah++;gambar()});
setInterval(()=>detak?.(),1000);
let yLalu=0;const turun=()=>{const y=scrollY;document.body.classList.toggle('turun',y>(($('#hero')?.offsetHeight||0)*.55));if(Math.abs(y-yLalu)>8){document.body.classList.toggle('ringkas',y>yLalu&&y>200);yLalu=y}};
addEventListener('scroll',()=>{turun();const a=$('.alat');if(a)document.body.classList.toggle('lekat',a.getBoundingClientRect().top<=$('#atas').offsetHeight+2)},{passive:true});
document.documentElement.style.setProperty('--arab',S.arab+'px');
$('#avaM').innerHTML=logo();terapkanTema();kotaAtas();{const u=()=>document.body.classList.toggle('pulauHP',!window.BakdaAndroid&&$('#aman').offsetHeight>=50&&(matchMedia('(display-mode:standalone)').matches||navigator.standalone===true));u();addEventListener('resize',u)}gambar();

