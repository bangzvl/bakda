// Murottal dengan pemutar mengambang bergaya Dynamic Island
// Dua sumber: berkas di folder audio/ dan aliran per ayat dari EveryAyah (hanya di luar Claude).
// Versi Claude memakai WebM Opus (batas 256 MB per versi), versi unduhan memakai MP3.
// Surah panjang dibagi beberapa berkas. W = awal tiap ayat dalam satu surah, K = awal tiap berkas pada garis waktu yang sama.
const PILIHAN43=new Set([1,18,36,55,56,67,...Array.from({length:37},(_,i)=>i+78)]),ASET=f=>{const i=QDATA.aset?.[f];return i?'/_blob/'+i[0]:f};   // di Claude, sebagian rekaman disimpan sebagai aset
const ADA=DI_CLAUDE?{sudais:null,alafasy:null,ghamadi:null,muaiqly:null,dussary:null,basit:null,minshawi:null,husary:null}:window.BakdaAndroid?{alafasy:PILIHAN43,husary:PILIHAN43}:{husary:PILIHAN43};   // null = 114 surah
const polosH=q=>q==='husary'&&!DI_CLAUDE&&!window.BakdaAndroid,berkasQ=(q,n)=>polosH(q)?`audio/${n}.mp3`:ASET(`audio/${q}/${n}.webm`),bisaOpus=!DI_CLAUDE||!!new Audio().canPlayType('audio/webm; codecs=opus');
const punya=(q,s)=>q in ADA&&(!ADA[q]||ADA[q].has(s));
// Suara tidak pernah diganti diam-diam: selalu qari yang dipilih, atau pesan bila rekamannya belum bisa dimuat.
const sumberQ=s=>{const q=QARI[S.qari][2];return punya(q,s)?q:null};
const namaQ=q=>QARI.find(x=>x[2]===q)[0];
const dataQ=async q=>polosH(q)?(await muat('audio','waktu-audio')):(DI_CLAUDE&&await muat('aset'),muat('wk-'+q,'suara/'+q));
const iramaQ=(q,s)=>polosH(q)?QDATA.irama?.[s]:QDATA[`ir-${q}-${QDATA['wk-'+q]?.[s]?.c}`]?.[s];
const muatI=async(q,s)=>polosH(q)?muat('irama'):muat(`ir-${q}-${QDATA['wk-'+q]?.[s]?.c}`,`suara/${q}-${QDATA['wk-'+q]?.[s]?.c}`);
const mnt=t=>{t=Math.max(0,t|0);return(t/60|0)+PJ+String(t%60).padStart(2,'0')};
const main_={audio:new Audio(),lagi:new Audio(),daftar:[],i:0,jalan:false,gagal:'',buka:false,ulang:false,laju:1,berkas:'',kasus:0,W:null,K:[0],q:null,
  url:([s,a])=>`https://everyayah.com/data/${QARI[S.qari][1]}/${tiga(s)}${tiga(a)}.mp3`,
  qari(){return this.q?namaQ(this.q):QARI[S.qari][0]},
  bag(t){return Math.max(0,this.K.findLastIndex(k=>k<=t+.005))},p:0,
  alamat(s,p){return berkasQ(this.q,(this.F||s)+(p?'-'+(p+1):''))},F:'',o:0,
  kini(){return this.W?this.K[this.p]-this.o+this.audio.currentTime:this.audio.currentTime},
  tandai(gulir){$$('.ay.aktif,.mushaf .aktif').forEach(e=>e.classList.remove('aktif'));const el=$(`#a-${this.daftar[this.i].join('-')}`);if(el){el.classList.add('aktif');if(gulir)el.scrollIntoView({block:'center',behavior:'smooth'})}},
  async mulai(i,gulir=true){if(window.bunyi_?.jalan)bunyi_.a.pause();const x=this.daftar[i];if(!x)return this.henti();this.lepasJeda();const kasus=++this.kasus,baru=!this.jalan;if(this.sS!==x[0]){this.sS=x[0];this.audio.pause();this.W=null;this.q=null;this.K=[0];this.p=0;this.F='';this.o=0}this.pindah=false;this.i=i;this.jalan=true;this.gagal='';this.tandai(gulir);this.gambar(baru);
    const[s,a]=x;try{
      const q=sumberQ(s);if(q){const X=(await dataQ(q))[s];if(kasus!==this.kasus)return;this.q=q;this.W=X.t||X;this.K=X.k||[0];this.F=X.f||'';this.o=X.o||0;   // beberapa surah pendek berbagi satu berkas (F) dan mulai pada detik o
        await this.ke(this.W[a-1]+(a>1?.02:0),true)}
      else{this.berkas='';this.W=null;this.q=null;this.audio.src=this.url(x);const n=this.daftar[i+1];if(n&&!sumberQ(n[0])){this.lagi.preload='auto';this.lagi.src=this.url(n)}
        this.audio.playbackRate=this.laju;await this.audio.play()}
      this.audio.playbackRate=this.laju;this.media()
    }catch(e){if(kasus===this.kasus&&e.name!=='AbortError'){this.gagal=e.name==='NotAllowedError'?'izin':'muat';this.gambar()}}},
  // Pindah ke detik t pada garis waktu surah. Bila server tidak melayani lompatan, berkas diunduh utuh lalu diputar dari memori.
  // ulang tiap ayat (S.ulangN) dan jeda antar ayat (S.jedaA)
  jedaT:0,jedaOk:false,hk:'',hn:0,lepasJeda(){clearTimeout(this.jedaT);this.jedaT=0;this.jedaOk=false},
  tahan(x){const k=x.join();if(this.hk!==k){this.hk=k;this.hn=0}
    if(!this.jedaOk){const p=this.W?this.W[x[1]]-this.W[x[1]-1]:this.audio.duration||0,ms=S.jedaA==='ayat'?p*1000/this.laju:S.jedaA*1000,ks=this.kasus;if(ms>0){this.audio.pause();this.jedaT=setTimeout(()=>{this.jedaT=0;if(ks===this.kasus&&this.jalan){this.jedaOk=true;this.selesaiAyat()}},ms);this.isi();return true}}
    this.jedaOk=false;if(++this.hn<S.ulangN){this.W?this.ke(this.W[x[1]-1]+.02,true).catch(()=>{}):this.mulai(this.i,false);return true}this.hn=0;return false},
  selesaiAyat(){const x=this.daftar[this.i],W=this.W;if(this.ulang)return W?this.ke(W[x[1]-1]+.02,true).catch(()=>{}):this.mulai(this.i,false);if(this.tahan(x))return;if(this.balik())return;
    const n=this.daftar[this.i+1];if(W&&n&&n[0]===x[0]&&n[1]===x[1]+1){this.i++;this.tandai(true);this.isi();this.media();if(this.bag(W[x[1]])!==this.p||this.audio.ended)this.ke(W[x[1]],true).catch(()=>{});else if(this.audio.paused)this.audio.play().catch(()=>{})}else this.lanjut(this.i+1)},
  async ke(t,main=!this.audio.paused){clearTimeout(this.jedaT);this.jedaT=0;const a=this.audio,s=this.daftar[this.i][0],p=this.bag(t),f=this.alamat(s,p),d=t-this.K[p]+this.o,kasus=this.kasus,pas=()=>Math.abs(a.currentTime-d)<1.5||a.currentTime>d&&a.currentTime<d+4;this.pindah=true;this.p=p;
    const siap=()=>a.readyState>0?0:new Promise((y,n)=>{a.addEventListener('loadedmetadata',y,{once:true});a.addEventListener('error',()=>n(Error('muat')),{once:true})});
    if(this.berkas!==f){this.berkas=f;a.src=f;a.load()}
    let jalan=main?a.play():null;jalan?.catch(()=>{});await siap();if(kasus!==this.kasus||this.berkas!==f)return;if(d>.05||a.currentTime>.3)a.currentTime=d;a.playbackRate=this.laju;
    if(!a.src.startsWith('blob:')&&location.protocol!=='file:'&&d>.5){await new Promise(r=>setTimeout(r,250));if(kasus!==this.kasus||this.berkas!==f)return;
      if(!pas()){const b=await(await fetch(f)).blob();if(kasus!==this.kasus||this.berkas!==f)return;if(this.urlB)URL.revokeObjectURL(this.urlB);this.urlB=URL.createObjectURL(b);a.src=this.urlB;await siap();a.currentTime=d;a.playbackRate=this.laju;if(main)jalan=a.play()}}
    if(kasus===this.kasus&&this.berkas===f)this.pindah=false;if(main&&jalan)await jalan},
  gel:{},gelombang(s){if(!this.W)return'';const kg=this.q+s;if(this.gel[kg])return this.gel[kg];const G=QDATA['wk-'+this.q]?.[s]?.g;if(G)return this.gel[kg]=[...G].map((c,k)=>{const h=5+33*(parseInt(c,36)/35);return`M${k*5+1} ${(20-h/2).toFixed(1)}h3v${h.toFixed(1)}h-3z`}).join('');const I=iramaQ(this.q,s);if(!I){muatI(this.q,s).then(()=>this.jalan&&this.isi()).catch(()=>{});return''}const n=I.length/3|0,N=56;let v=[];for(let k=0;k<N;k++){let q=0,c=0;for(let j=k*n/N|0;j<((k+1)*n/N|0);j++){q+=parseInt(I[j*3],36);c++}v.push(q/(c||1))}const mx=Math.max(...v),mn=Math.min(...v);return this.gel[kg]=v.map((q,k)=>{const h=5+33*Math.pow((q-mn)/(mx-mn||1),.9);return`M${k*5+1} ${(20-h/2).toFixed(1)}h3v${h.toFixed(1)}h-3z`}).join('')},
  rentang:null,tidur:0,tidurP:'',
  balik(){const r=this.rentang,x=this.daftar[this.i];if(!r||x[0]!==r.s||x[1]!==r.a2)return false;r.ke++;if(r.kali&&r.ke>=r.kali){this.henti();aktiv('ulang','Pengulangan selesai',`${nama(r.s)} ayat ${r.a1} sampai ${r.a2}, ${r.kali} kali.`,'ulang','w6','surah-'+r.s+'-'+r.a1)}else this.mulai(this.daftar.findIndex(y=>y[0]===r.s&&y[1]===r.a1));return true},
  lanjut(j){const n=this.daftar[j];const kn=this.daftar[this.i];if(this.tidur==='surah'&&n?.[0]!==kn[0])return this.usai(kn[0]);if(!n){if(S.lanjutS!==false&&kn[0]<114&&kn[1]===SURAH[kn[0]-1][4]){const b=kn[0]+1;this.daftar=this.daftar.concat(QDATA.ayat[b].map((_,m)=>[b,m+1]));return this.mulai(j)}return this.usai(kn[0])}this.mulai(j)},
  usai(s){this.henti();aktiv('murottal','Murottal selesai',`Surah ${nama(s)} sudah selesai diputar.`,'suara','w1','surah-'+s)},
  detik(){const x=this.daftar[this.i];if(!x||!this.jalan)return;if(this.tidur>0&&Date.now()>this.tidur){this.henti();return pesan('Murottal berhenti otomatis')}
    if(this.jedaT)return;if(this.W&&!this.pindah&&!this.audio.seeking){const t=this.kini(),W=this.W;
      if(t>=W[x[1]]-.03)return this.selesaiAyat();   // ayat selesai
      else{const p=this.p+1;if(p<this.K.length&&this.K[p]-t<40){const f=this.alamat(x[0],p);if(!this.lagi.src.endsWith(f)){this.lagi.preload='auto';this.lagi.src=f}}}}
    this.maju()},
  maju(){const p=$('#plRentang');if(!p||p.matches(':active'))return;const[t,d]=this.durasi();p.max=d||1;p.value=t;p.closest('.wv').style.setProperty('--p',(d?t/d*100:0)+'%');$('#plT').textContent=mnt(t);$('#plD').textContent='-'+mnt(d-t)},
  durasi(){return this.W?[this.kini(),this.W.at(-1)]:[this.audio.currentTime||0,this.audio.duration||0]},
  henti(){setTimeout(segarPutar);this.rentang=null;this.tidur=0;this.tidurP='';this.kasus++;this.lepasJeda();this.sS=0;this.jalan=this.buka=false;this.audio.pause();$$('.ay.aktif,.mushaf .aktif').forEach(e=>e.classList.remove('aktif'));sesi();const p=$('#pulau');this.lebar();p.classList.add('pergi');setTimeout(()=>{if(!this.jalan&&!PL.m.replace('murottal','')){p.hidden=true;document.body.classList.remove('adaPulau')}},320)},
  gambar(baru){const p=$('#pulau');p.hidden=!this.jalan;if(!this.jalan)return;p.classList.remove('pergi');document.body.classList.add('adaPulau');if(baru){p.classList.remove('lahir');void p.offsetWidth;p.classList.add('lahir')}this.isi()},
  isi(){const p=$('#pulau'),x=this.daftar[this.i];if(!x)return;const[s,a]=x,A=QDATA.ayat,diam=this.audio.paused&&!this.jedaT,bar='<span class="glm eqb" aria-hidden="true"><span class="eq"><i></i><i></i><i></i><i></i><i></i></span></span>';
    this.lebar();p.classList.toggle('diam',diam);
    const pesanG={izin:'Ketuk tombol putar untuk memulai.',muat:bisaOpus?'Rekaman gagal dimuat. Periksa koneksi internet.':'Perangkat ini belum mendukung format rekamannya. Perbarui peramban, atau iOS ke versi 17.4 ke atas.',}[this.gagal];
    const jml=this.daftar.filter(y=>y[0]===s).length,wv=this.gelombang(s);
    const html=`<button class="kcl" data-a="pulau" aria-label="${esc(nama(s))} ayat ${a}, buka pemutar">${logoP}<span class="plj"><span><b>${esc(nama(s))}</b> ${a}</span></span>${bar}</button>
    <div class="bsr"><div class="plw" aria-hidden="true">${SURAH[s-1][2]}</div><div class="pla">${logoP}<div class="plj"><b data-a="pulau">${esc(nama(s))}<small class="plN">${a}/${SURAH[s-1][4]}</small><span class="ar plR" lang="ar">${SURAH[s-1][2]}</span></b><button class="plq" data-a="pilihQari" aria-label="Ganti qari, sekarang ${esc(this.qari())}"><span>${esc(this.qari())}</span>${ik('bawah')}</button></div>${bar}</div>
    <div class="ply"><span class="pln">Ayat ${a} dari ${SURAH[s-1][4]}</span><p class="ar" lang="ar">${twj(A?.[s]?.[a-1]?.[0]||'')}</p><p class="plt"${S.artiP?' data-on="1"':''}>${kaki(A?.[s]?.[a-1]?.[2]||'')}</p></div>
    ${pesanG?`<p class="plg">${pesanG}</p>${this.gagal==='muat'&&S.qari!==QARI.findIndex(q=>q[2]==='husary')&&punya('husary',s)?'<p class="plg"><button class="tmb" data-a="simpananQ">Putar dengan suara Al-Husary</button></p>':''}`:`<div class="plr"><div class="wv${wv?'':' rata'}">${wv?`<svg viewBox="0 0 280 40" preserveAspectRatio="none"><path d="${wv}"/></svg><svg class="on" viewBox="0 0 280 40" preserveAspectRatio="none"><path d="${wv}"/></svg>`:'<i></i><i class="on"></i>'}<input id="plRentang" type="range" min="0" max="1" step="0.1" value="0" aria-label="Posisi rekaman"></div><div class="plm"><span id="plT">0.00</span><span id="plD">0.00</span></div></div>`}
    <div class="plk"><button data-a="laju" aria-label="Kecepatan">${String(this.laju).replace('.',KM)}x</button><button data-a="mundur" aria-label="Ayat sebelumnya">${ikp('mundur')}</button><button class="plu" data-a="jeda" aria-label="${diam?'Putar':'Jeda'}">${diam?ikp('putar'):ik('jeda')}</button><button data-a="maju" aria-label="Ayat berikutnya">${ikp('maju')}</button><button data-a="ulangAyat" aria-pressed="${this.ulang}" aria-label="Ulangi ayat ini">${ik('ulang')}</button></div>
    ${barisPl(s,a)}<div class="plb"><a href="#surah-${s}-${a}">Buka ayat</a><button class="plx" data-a="aturM" aria-pressed="${!!(this.rentang||this.tidur)}">Atur</button><button data-a="hentiAudio">Berhenti</button></div></div>`;
    if(html!==this.html)this.tambal(p,html);this.lebar();segarPutar();this.maju();this.denyut();sesi()},
  // hanya bagian yang berubah yang diganti, jadi pulau tidak berkedip saat ayat berpindah
  tambal(p,html){const t=document.createElement('template');t.innerHTML=html;const[k,b]=t.content.querySelectorAll('.kcl,.bsr'),k0=$('.kcl',p),b0=$('.bsr',p),A=[...b.children].map(e=>e.outerHTML),L=this.anak;this.html=html;this.anak=A;
    if(!k0||!b0||L?.length!==A.length){p.replaceChildren(...t.content.childNodes);return}
    k0.setAttribute('aria-label',k.getAttribute('aria-label'));k0.replaceChildren(...k.childNodes);const B=[...b.children];[...b0.children].forEach((e,i)=>{if(A[i]!==L[i])e.replaceWith(B[i])})},
  lebar(){const p=$('#pulau');p.classList.toggle('buka',this.buka);const k=$('.kcl',p),b=$('.bsr',p);if(k){k.setAttribute('aria-expanded',this.buka);k.tabIndex=this.buka?-1:0}if(b)b.inert=!this.buka},html:'',
  // batang suara mengikuti kekuatan suara rekaman (data/irama.js, 12,5 sampel per detik, 3 pita nada)
  tk:[0,0,0,0,0],lv:0,
  denyut(){if(this.raf)return;if(this.W&&!QDATA['wk-'+this.q]?.[this.daftar[this.i][0]]?.g&&!iramaQ(this.q,this.daftar[this.i][0]))muatI(this.q,this.daftar[this.i][0]).catch(()=>{});const lepas=()=>{const a=this.audio,I=this.W&&iramaQ(this.q,this.daftar[this.i]?.[0]),main=this.jalan&&!a.paused&&!this.gagal;
      const nilai=(p,mundur)=>{if(!main)return 0;if(!I){const t=performance.now()/1000-mundur*.08;return .28+.3*Math.abs(Math.sin(t*(2.1+p)))*Math.abs(Math.cos(t*(1.3+p*.7)))+.2*Math.abs(Math.sin(t*5.3+p))}
        const f=Math.max(0,this.kini()*12.5-mundur),i=f|0,g=j=>parseInt(I[j*3+p]||'0',36)/35;return Math.pow(g(i)+(g(i+1)-g(i))*(f-i),.72)};
      const m=[nilai(2,.9),nilai(1,.4),nilai(0,0),nilai(1,.9),nilai(2,1.6)];let gerak=main;
      this.tk=this.tk.map((v,i)=>{const n=v+(m[i]-v)*(m[i]>v?.45:.16);if(Math.abs(n-m[i])>.004)gerak=true;return n});this.lv+=((m[2]*.65+m[1]*.35)-this.lv)*.22;
      $$('#pulau .eq').forEach(e=>[...e.children].forEach((b,i)=>b.style.transform=`scaleY(${(.14+.86*this.tk[i]).toFixed(3)})`));
      this.raf=gerak?requestAnimationFrame(lepas):0};this.raf=requestAnimationFrame(lepas)},
  media(){const m=navigator.mediaSession;if(!m||!window.MediaMetadata)return;const x=this.daftar[this.i];try{m.metadata=new MediaMetadata({title:`${nama(x[0])} ayat ${x[1]}`,artist:this.qari(),album:"Bakda"});m.setActionHandler('play',()=>this.audio.play());m.setActionHandler('pause',()=>this.audio.pause());m.setActionHandler('nexttrack',()=>AKSI.maju());m.setActionHandler('previoustrack',()=>AKSI.mundur())}catch{}}};
{const a=main_.audio;a.preload='auto';a.preservesPitch=true;
a.onended=()=>{if(!main_.jalan||main_.jedaT||main_.pindah||!main_.W&&main_.sS&&sumberQ(main_.sS))return;main_.selesaiAyat()};
a.onplay=a.onpause=()=>{if(!main_.jalan)return;if(!a.paused)main_.gagal='';main_.isi()};a.ontimeupdate=()=>main_.detik();
let asetC=false;const asetCocok=async()=>{if(!DI_CLAUDE||asetC)return false;asetC=true;try{const n=await window.claude.use('assets');if(!n)return false;const L=(await n.list()).assets,U=new Map(L.map(x=>[x.sizeBytes,x.id]));let j=0;for(const v of Object.values(QDATA.aset||{}))if(!L.some(x=>x.id===v[0])&&U.has(v[1])){v[0]=U.get(v[1]);j++}return j>0}catch{return false}};
a.onerror=async()=>{if(main_.jalan&&a.getAttribute('src')){if(a.src.includes('/_blob/')&&!asetC){const i=main_.i;if(await asetCocok()&&main_.jalan){main_.berkas='';return main_.mulai(i,false)}if(!main_.jalan)return}main_.berkas='';main_.pindah=false;main_.gagal='muat';main_.isi()}}}
AKSI.putar=async k=>{main_.rentang=null;const[s,a]=k.split(':').map(Number);const A=await ayat();let d=baca?.daftar,i=d?d.findIndex(x=>x[0]===s&&x[1]===a):-1;
  if(i<0||d.length<2){d=A[s].map((_,n)=>[s,n+1]);i=a-1}
  const kn=main_.jalan&&main_.daftar[main_.i];main_.daftar=d;if(kn&&main_.audio.src&&kn[0]===s&&kn[1]===a){main_.i=i;return AKSI.jeda()}main_.mulai(i,false)};
// semua tombol putar di halaman ikut berubah: segitiga, jeda, atau lingkaran memuat
const segarPutar=()=>{const x=main_.jalan?main_.daftar[main_.i]:null,main=!!x&&!main_.gagal&&(!main_.audio.paused||!!main_.jedaT),sb=main&&!main_.jedaT&&main_.audio.readyState<3;
  $$('[data-a^="putar:"],[data-a^="putarS:"]').forEach(b=>{const[f,s,a]=b.dataset.a.split(':'),ini=!!x&&+s===x[0]&&(f==='putarS'||+a===x[1]),m=ini&&main,k=m?'jeda':'putar';b.classList.toggle('jln',m);b.classList.toggle('mt',m&&sb);
    if(b.dataset.h===k||!b.dataset.h&&k==='putar')return;b.dataset.h=k;const v=$('svg',b);if(v)v.outerHTML=m?ik('jeda'):ikp('putar');const t=$('span',b);if(t){b.dataset.t0??=t.textContent;t.textContent=m?T('Jeda'):b.dataset.t0}b.dataset.l0??=b.getAttribute('aria-label')||'';if(b.dataset.l0)b.setAttribute('aria-label',m?T('Jeda'):b.dataset.l0)})};
main_.audio.addEventListener('playing',()=>segarPutar());for(const k of['seeked','durationchange'])main_.audio.addEventListener(k,()=>main_.jalan&&sesi());main_.audio.addEventListener('waiting',()=>segarPutar());
AKSI.putarS=(s,a)=>main_.jalan&&main_.daftar[main_.i]?.[0]===+s?AKSI.jeda():AKSI.putar(s+':'+a);
AKSI.pulau=()=>{main_.buka=!main_.buka;main_.lebar()};
AKSI.jeda=()=>main_.jedaT?(clearTimeout(main_.jedaT),main_.jedaT=0,main_.jedaOk=true,main_.isi()):main_.audio.paused?(main_.gagal==='muat'?main_.mulai(main_.i,false):main_.audio.play().catch(()=>{})):main_.audio.pause();
AKSI.maju=()=>main_.i+1<main_.daftar.length?main_.mulai(main_.i+1):main_.henti();AKSI.mundur=()=>main_.mulai(Math.max(0,main_.i-1));AKSI.hentiAudio=()=>main_.henti();
AKSI.laju=()=>{S.laju=main_.laju={1:1.25,1.25:1.5,1.5:.75,.75:1}[main_.laju]||1;simpan();main_.audio.playbackRate=main_.laju;main_.isi()};AKSI.ulangAyat=()=>{main_.ulang=!main_.ulang;main_.isi();pesan(main_.ulang?'Ayat ini diulang terus':'Pengulangan dimatikan')};
MASUKAN.plRentang=v=>{const t=+v;if(!main_.W)main_.audio.currentTime=t;else{main_.ke(t).catch(()=>{});const s=main_.daftar[main_.i][0],a=main_.W.findLastIndex(w=>w<=t+.01)+1,i=main_.daftar.findIndex(x=>x[0]===s&&x[1]===a);if(i>=0&&i!==main_.i){main_.i=i;main_.tandai(true);main_.isi()}}};
document.addEventListener('pointerdown',e=>{if(main_.buka&&!e.target.closest('#pulau')&&!dlg.open){main_.buka=false;main_.lebar()}});

// ---- pilihan qari ----
S.lanjutS??=true;let cariM='';const barisM=()=>{const k=lurus(cariM),L=SURAH.filter(s=>!k||lurus(s[1]).includes(k)||String(s[0])===cariM.trim());return L.map(s=>{return`<div class="sr"><button class="gel" data-a="putarS:${s[0]}:1" aria-label="Putar ${esc(s[1])}">${ikp('putar')}</button><a href="#surah-${s[0]}" style="text-decoration:none;color:inherit"><b>${s[0]}. ${esc(s[1])}</b><small>${s[4]} ayat</small></a><span class="ar">${s[2]}</span></div>`}).join('')||'<p class="ket">Surah tidak ditemukan.</p>'};
MASUKAN.cariM=v=>{cariM=v;$('#surahM').innerHTML=barisM()};
const barisQ=()=>`<div class="kqB"><a class="kqU" href="#qari-${QARI[S.qari][2]}">${potretQ(S.qari)}<span class="t"><small>Qari pilihan</small><b class="namaQ">${esc(QARI[S.qari][0])}</b><small>${ketQ(S.qari)}</small></span></a><div class="kqD" role="radiogroup" aria-label="Ganti qari">${QARI.map((q,i)=>`<button role="radio" aria-checked="${i===S.qari}" data-a="qari:${i}" aria-label="${esc(q[0])}">${potretQ(i)}<span>${esc(pendekQ(q[0]))}</span></button>`).join('')}</div></div>`;
HAL.murottal=()=>{baca=null;cariM='';return`<div class="isi"><h1>Murottal</h1><div id="barisQ">${barisQ()}</div><input id="cariM" type="search" placeholder="Cari nama atau nomor surah" aria-label="Cari surah" style="margin:0 0 14px"><div class="surahs" id="surahM">${barisM()}</div></div>`};
