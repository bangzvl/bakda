// Pengingat shalat, catatan ayat, gambar ayat, target bacaan, pengulangan murottal, utang puasa, cadangan data
const hariK=()=>iso(hariIni());

// ---- judul tema di dalam surah ----
const temaHtml=(s,a)=>{const t=QDATA.tema?.[s+':'+a];return t?`<h2 class="tmx">${esc(t)}</h2>`:''};
const temaCari=q=>{const k=lurus(q).split(/\s+/).filter(x=>x.length>2);if(!k.length||!QDATA.tema)return'';const r=Object.entries(QDATA.tema).filter(([,t])=>{const n=lurus(t);return k.every(x=>n.includes(x))}).slice(0,8);
  return r.length?`<h2 style="margin:18px 0 8px">Tema</h2><div class="daf" style="margin:0">${r.map(([x,t])=>{const[s,a]=x.split(':');return`<a class="brs" href="#surah-${s}-${a}"><span class="gel">${s}</span><span class="t"><b>${esc(t)}</b><small>${esc(nama(s))} mulai ayat ${a}</small></span></a>`}).join('')}</div>`:''};

// ---- menu tiap ayat ----
AKSI.lagi=k=>{const[s,a]=k.split(':');buka(`${nama(s)} ayat ${a}`,`<div class="daf" style="margin:0">${[['salinAyat','salin','w1','Salin teks dan arti'],['gambarAyat','gambar','w2','Jadikan gambar'],['catatan','pena','w3',S.catat[k]?'Ubah catatan':'Tulis catatan'],['ulangDari','ulang','w6','Ulangi untuk hafalan']].map(([f,i,w,n])=>`<button class="brs" data-a="${f}:${k}"><span class="ub ${w}">${ik(i)}</span><span class="t" style="text-align:left"><b>${n}</b></span></button>`).join('')}</div>`)};
const catHtml=k=>S.catat[k]?`<button class="ctn" data-a="catatan:${k}">${ik('pena')}<span>${esc(S.catat[k])}</span></button>`:'';
AKSI.catatan=k=>{const[s,a]=k.split(':');buka('Catatan ayat',`<label for="catT">${esc(nama(s))} ayat ${a}</label><textarea id="catT" data-k="${k}" rows="6" maxlength="3000" style="margin:8px 0 6px" placeholder="Tulis pelajaran atau pengingat Anda">${esc(S.catat[k]||'')}</textarea><p class="ket">Tersimpan otomatis di perangkat ini.</p><div class="baris"><button class="tmb" data-a="tutup">Selesai</button>${S.catat[k]?`<button class="tmb dua" data-a="hapusCat:${k}">Hapus</button>`:''}</div>`);$('#catT').focus()};
const segarCat=k=>{const e=$(`#a-${k.replace(':','-')} .wCat`);if(e)e.innerHTML=catHtml(k)};
MASUKAN.catT=v=>{const k=$('#catT').dataset.k;if(v.trim())S.catat[k]=v;else delete S.catat[k];simpan();segarCat(k)};
AKSI.hapusCat=k=>{delete S.catat[k];simpan();segarCat(k);dlg.close();pesan('Catatan dihapus')};
const daftarCat=()=>{const K=Object.keys(S.catat);return K.length?`<h2 style="margin:26px 0 10px">Catatan</h2><div class="daf" style="margin:0">${K.map(k=>{const[s,a]=k.split(':');return`<a class="brs" href="#surah-${s}-${a}"><span class="ub w3">${ik('pena')}</span><span class="t"><b>${esc(nama(s))} ayat ${a}</b><small class="ptg">${esc(S.catat[k])}</small></span></a>`}).join('')}</div>`:''};

// ---- gambar ayat ----
const unduh=DI_CLAUDE?window.claude.use('downloads').catch(()=>null):null;
async function simpanBerkas(blob,namaF){try{if(DI_CLAUDE){const d=await Promise.race([unduh,new Promise(r=>setTimeout(r,3000))]);if(!d)return pesan('Penyimpanan belum tersedia di tampilan ini');await d.save({filename:namaF,data:blob});return pesan('Berkas disimpan')}
    if(window.BakdaAndroid){const r=new FileReader();r.onload=()=>BakdaAndroid.simpan(namaF,(blob.type||'application/octet-stream').split(';')[0],String(r.result).split(',')[1]);r.readAsDataURL(blob);return}
    const f=new File([blob],namaF,{type:blob.type});if(navigator.canShare?.({files:[f]})&&matchMedia('(pointer:coarse)').matches)return await navigator.share({files:[f]});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=namaF;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);pesan('Berkas diunduh')}
  catch(e){if(e?.code==='declined'||e?.name==='AbortError')return;pesan(e?.code==='host_unavailable'?'Buka di peramban untuk menyimpan berkas':'Berkas gagal disimpan')}}
const logoTetap=h=>{const w=h?{r1:'#2b4a7d',r2:'#101a2c',c1:'#17233a',c2:'#080d18',a:'#7cc0ff',b:'#1b6cf0',t:'#4a9bff',l:'#3f8fee'}:{r1:'#bfdcff',r2:'#eef6ff',c1:'#f4f9ff',c2:'#d6e9ff',a:'#2384fb',b:'#0f4fc4',t:'#0a3cb4',l:'#8ec5fb'};
  return logo().replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" ').replace(/var\(--lg-(\w+)\)/g,(m,n)=>w[n]).replace('class="lgl"',`fill="none" stroke="${w.l}" stroke-width="4"`).replace('class="lgs"',`fill="${w.b}" fill-opacity=".22"`).replace('class="lgt_"',`fill="${w.t}"`)};
let gbr=null,gbrTema='putih';
async function lukisAyat(k){const[s,a]=k.split(':'),v=(await ayat())[s][a-1],h=gbrTema==='hitam',c=$('#knv'),x=c.getContext('2d'),W=1080,H=1350;c.width=W;c.height=H;gbr=null;
  await Promise.all(['60px Mushaf','600 40px "Inter V"','500 32px "Inter V"'].map(f=>document.fonts.load(f,f.includes('Mushaf')?'بسم':'a').catch(()=>{})));
  const g=x.createLinearGradient(0,0,W,H);h?(g.addColorStop(0,'#14233f'),g.addColorStop(.6,'#070d18'),g.addColorStop(1,'#020408')):(g.addColorStop(0,'#ffffff'),g.addColorStop(.5,'#e6f1ff'),g.addColorStop(1,'#bcd9ff'));x.fillStyle=g;x.fillRect(0,0,W,H);
  const r=x.createRadialGradient(W/2,190,20,W/2,190,620);r.addColorStop(0,h?'#1d6cf04d':'#ffffff');r.addColorStop(1,h?'#1d6cf000':'#ffffff00');x.fillStyle=r;x.fillRect(0,0,W,H);
  const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(logoTetap(h));await im.decode().catch(()=>{});if(im.width)x.drawImage(im,W/2-85,80,170,170);
  const bagi=(t,f,m)=>{x.font=f;const L=[];let b='';for(const w of t.split(/\s+/)){const n=b?b+' '+w:w;if(x.measureText(n).width>m&&b){L.push(b);b=w}else b=n}L.push(b);return L};
  let muatK=null;for(let z=78;z>=30&&!muatK;z-=2){const q=Math.max(27,Math.min(38,z*.56)),A=bagi(v[0],`${z}px Mushaf`,900),T=bagi(polos(v[2]),`500 ${q}px "Inter V", sans-serif`,860),t=A.length*z*1.85+46+T.length*q*1.5;if(t<=850)muatK={z,q,A,T,t}}
  const inti=$('#gbrInfo');if(!muatK){x.fillStyle=h?'#fff':'#0a1a33';x.font='600 40px "Inter V", sans-serif';x.textAlign='center';x.fillText('Ayat ini terlalu panjang untuk satu gambar',W/2,H/2);$('#gbrS').disabled=true;return}
  const{z,q,A,T,t}=muatK;let y=290+(870-t)/2;x.textAlign='center';x.fillStyle=h?'#ffffff':'#0a2258';x.direction='rtl';x.font=`${z}px Mushaf`;for(const l of A){y+=z*1.85;x.fillText(l,W/2,y-z*.55)}
  y+=46;x.direction='ltr';x.fillStyle=h?'#c9d8ec':'#2b3d59';x.font=`500 ${q}px "Inter V", sans-serif`;for(const l of T){y+=q*1.5;x.fillText(l,W/2,y-q*.35)}
  x.fillStyle=h?'#8cc3ff':'#1152c4';x.font='700 36px "Inter V", sans-serif';x.fillText(`QS ${nama(s)} ayat ${a}`,W/2,1246);x.fillStyle=h?'#9db1cd':'#4a5d7a';x.font='500 27px "Inter V", sans-serif';x.fillText("Bakda, baca keseharian Al-Qur'an",W/2,1294);
  c.toBlob(b=>{gbr=b;$('#gbrS')&&($('#gbrS').disabled=false)},'image/png')}
AKSI.gambarAyat=k=>{const[s,a]=k.split(':');gbrTema=temaKini();buka('Gambar ayat',`<canvas id="knv" role="img" aria-label="Gambar ${esc(nama(s))} ayat ${a}"></canvas><div class="pil" style="justify-content:center;margin-top:10px">${['putih','hitam'].map(t=>`<button data-a="gbrTema:${t}:${k}" aria-pressed="${gbrTema===t}">${t==='putih'?'Putih':'Hitam'}</button>`).join('')}</div><button class="tmb" id="gbrS" data-a="simpanGbr:${k}" style="width:100%" disabled>Simpan gambar</button>`);lukisAyat(k)};
AKSI.gbrTema=(t,s,a)=>{gbrTema=t;$$('dialog .pil button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a.includes(':'+t+':')));lukisAyat(s+':'+a)};
AKSI.simpanGbr=k=>gbr&&simpanBerkas(gbr,`bakda-${k.replace(':','-')}.png`);

// ---- murottal: rentang ulang dan timer tidur ----
AKSI.ulangDari=async k=>{const[s,a]=k.split(':').map(Number);dlg.close();if(!main_.jalan||main_.daftar[main_.i]?.[0]!==s)await AKSI.putar(k);AKSI.aturM(a)};
AKSI.aturM=mulai=>{const x=main_.daftar[main_.i];if(!x)return;const s=x[0],n=SURAH[s-1][4],r=main_.rentang,o=(p,q)=>Array.from({length:n},(_,i)=>`<option${i+1===q?' selected':''}>${i+1}</option>`).join(''),a1=r?.a1||+mulai||x[1],a2=r?.a2||Math.min(n,a1+2);
  buka('Atur murottal',`<h3>Ulangi beberapa ayat</h3><p class="ket">${esc(nama(s))}, cocok untuk menghafal.</p><div class="tiga" style="grid-template-columns:1fr 1fr 1.2fr;margin:0 0 12px"><div><label for="rA">Dari</label><select id="rA">${o('a',a1)}</select></div><div><label for="rB">Sampai</label><select id="rB">${o('b',a2)}</select></div><div><label for="rN">Sebanyak</label><select id="rN">${[[3,'3 kali'],[5,'5 kali'],[10,'10 kali'],[0,'Terus']].map(v=>`<option value="${v[0]}"${(r?r.kali:5)===v[0]?' selected':''}>${v[1]}</option>`).join('')}</select></div></div>
  <div class="baris"><button class="tmb" data-a="mulaiR">Mulai ulangi</button>${r?'<button class="tmb dua" data-a="hentiR">Matikan</button>':''}</div>
  <h3 style="margin-top:24px">Berhenti otomatis</h3><select id="tdr" aria-label="Berhenti otomatis" style="margin-top:8px">${[['','Tidak aktif'],['10','Setelah 10 menit'],['20','Setelah 20 menit'],['30','Setelah 30 menit'],['60','Setelah 1 jam'],['surah','Di akhir surah ini']].map(v=>`<option value="${v[0]}"${String(main_.tidurP||'')===v[0]?' selected':''}>${v[1]}</option>`).join('')}</select>`)};
AKSI.mulaiR=()=>{let a1=+$('#rA').value,a2=+$('#rB').value;if(a2<a1)[a1,a2]=[a2,a1];const s=main_.daftar[main_.i][0],kali=+$('#rN').value;const d=QDATA.ayat[s].map((_,i)=>[s,i+1]);main_.daftar=d;main_.ulang=false;main_.rentang={s,a1,a2,kali,ke:0};dlg.close();main_.mulai(a1-1);pesan(`Ayat ${a1} sampai ${a2} diulang${kali?` ${kali} kali`:' terus'}`)};
AKSI.hentiR=()=>{main_.rentang=null;dlg.close();main_.isi();pesan('Pengulangan dimatikan')};
MASUKAN.tdr=v=>{main_.tidurP=v;main_.tidur=v==='surah'?'surah':v?Date.now()+v*6e4:0;pesan(v?'Murottal akan berhenti otomatis':'Berhenti otomatis dimatikan')};

// ---- target dan statistik bacaan ----
let lihatT={},sentuh=Date.now();for(const e of['pointerdown','scroll','keydown'])addEventListener(e,()=>sentuh=Date.now(),{passive:true});
const hb=(k=hariK())=>S.baca[k]||{n:0,d:0};
const tambahBaca=K=>{const h=hariK();if(S.bacaK?.h!==h)S.bacaK={h,k:[]};const b=S.baca[h]??={n:0,d:0},t0=b.n;for(const k of K)if(!S.bacaK.k.includes(k)){S.bacaK.k.push(k);b.n++}if(b.n===t0)return;if(t0<S.tAyat&&b.n>=S.tAyat){(S.ibadah[h]??={}).tilawah=true;aktiv('target','Target bacaan tercapai',`${b.n} ayat dibaca hari ini.`,'buku','w2','ibadah')}simpan()};
const catatLihat=(k,ada)=>{clearTimeout(lihatT[k]);delete lihatT[k];if(ada)lihatT[k]=setTimeout(()=>{if(!document.hidden&&/^#(surah|juz)/.test(location.hash))tambahBaca([k])},2500)};
const setelahHal=()=>{const h=location.hash,K=baca.daftar.map(x=>x.join(':'));setTimeout(()=>{if(location.hash===h&&!document.hidden)tambahBaca(K)},9000)};
setInterval(()=>{if(document.hidden||!/^#(surah|juz|hal)-/.test(location.hash)||Date.now()-sentuh>9e4&&!(main_.jalan&&!main_.audio.paused))return;const b=S.baca[hariK()]??={n:0,d:0};b.d++;if(b.d%10===0)simpan()},1000);
const beruntun=()=>{let r=0;for(let t=hariIni()-(hb().n?0:HARI);hb(iso(t)).n;t-=HARI)r++;return r};
const cincinB=(z=64)=>{const p=Math.min(1,hb().n/S.tAyat),c=2*Math.PI*26;return`<svg class="cnc" width="${z}" height="${z}" viewBox="0 0 64 64" role="img" aria-label="${hb().n} dari ${S.tAyat} ayat"><circle cx="32" cy="32" r="26"/><circle class="is" cx="32" cy="32" r="26" stroke-dasharray="${(c*p).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 32 32)"/><text x="32" y="38" text-anchor="middle">${hb().n}</text></svg>`};
const kartuTarget=()=>`<a class="brs" href="#ibadah">${cincinB(56)}<span class="t"><b>Target hari ini</b><small>${hb().n} dari ${S.tAyat} ayat${beruntun()>1?` • ${beruntun()} hari berturut-turut`:''}</small></span>${ik('panah')}</a>`;
const panelBaca=()=>{const H=Array.from({length:7},(_,i)=>hariIni()-(6-i)*HARI),mx=Math.max(S.tAyat,...H.map(t=>hb(iso(t)).n));return`<div class="kc pnl"><div class="baris" style="flex-wrap:nowrap;gap:16px">${cincinB(84)}<div><h2>Bacaan Al-Qur'an</h2><p class="ket" style="margin:4px 0 0">${hb().n} dari ${S.tAyat} ayat, ${Math.round(hb().d/60)} menit hari ini. ${beruntun()} hari berturut-turut.</p></div></div><div class="grafik" style="height:120px;margin:16px 0">${H.map(t=>{const n=hb(iso(t)).n;return`<div><span>${n||''}</span><i style="height:${n/mx*100}%"></i><span>${fTgl(t,{weekday:'short'})}</span></div>`}).join('')}</div><label for="tAy">Target ayat per hari</label><input id="tAy" type="number" min="1" max="2000" value="${S.tAyat}" style="margin-top:6px"></div>`};
MASUKAN.tAy=v=>{S.tAyat=Math.min(2000,Math.max(1,+v||1));simpan()};
const panelUtang=()=>`<div class="kc pnl" style="margin-top:20px"><h2>Utang puasa</h2><p class="ket" style="margin:4px 0 12px">Catat hari puasa Ramadan yang perlu diganti.</p><div class="baris antara" style="flex-wrap:nowrap"><button class="bulat" data-a="utang:-1" aria-label="Sudah diganti satu hari"${S.utang?'':' disabled style="opacity:.35"'}>${ik('kurang')}</button><div style="text-align:center"><b class="agk num">${S.utang}</b><br><span class="ket">hari tersisa</span></div><button class="bulat" data-a="utang:1" aria-label="Tambah satu hari">${ik('tambah')}</button></div></div>`;
AKSI.utang=n=>{const l=S.utang;S.utang=Math.max(0,S.utang+ +n);simpan();const y=scrollY;gambar(1).then(()=>scrollTo(0,y));if(l&&!S.utang)aktiv('utang','Utang puasa lunas','Semua hari yang tercatat sudah diganti.','cek','w2','ibadah')};

// ---- bunyi lembut untuk pengingat ----
let ac;addEventListener('pointerdown',()=>{try{ac??=new(window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}},{passive:true});
const denting=()=>{if(!S.ingat.suara||!ac||ac.state!=='running')return;[523.25,659.25,783.99,1046.5].forEach((f,i)=>{const t=ac.currentTime+i*.42,o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+1.9);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+2)})};

// ---- pengaturan dan cadangan ----
AKSI.cadangan=()=>buka('Cadangan data',`<p>Markah, catatan, target, dan catatan ibadah hanya tersimpan di perangkat ini. Simpan cadangan sebelum ganti ponsel atau menghapus data peramban.</p><div class="baris"><button class="tmb" data-a="simpanCad">Simpan berkas</button><button class="tmb dua" data-a="salinCad">Salin teks</button></div><h3 style="margin-top:24px">Pulihkan</h3><p class="ket">Data di perangkat ini akan diganti dengan isi cadangan.</p><input id="cadF" type="file" accept=".json,application/json" aria-label="Berkas cadangan"><textarea id="cadT" rows="3" placeholder="Atau tempel teks cadangan di sini" aria-label="Teks cadangan" style="margin:10px 0"></textarea><button class="tmb" data-a="pulihCad">Pulihkan data</button>`);
const isiCad=()=>JSON.stringify({bakda:1,tanggal:hariK(),data:S});
AKSI.simpanCad=()=>simpanBerkas(new Blob([isiCad()],{type:'application/json'}),`bakda-cadangan-${hariK()}.json`);AKSI.salinCad=()=>salin(isiCad());
document.addEventListener('change',async e=>{if(e.target.id==='cadF'&&e.target.files[0])$('#cadT').value=await e.target.files[0].text()});
AKSI.pulihCad=()=>{let d;try{d=JSON.parse($('#cadT').value).data;if(!d||typeof d!=='object')throw 0}catch{return pesan('Teks cadangan tidak terbaca')}
  const ay=k=>/^\d{1,3}:\d{1,3}$/.test(k)&&SURAH[k.split(':')[0]-1]?.[4]>=+k.split(':')[1]&&+k.split(':')[1]>0,tg=k=>/^\d{4}-\d\d-\d\d$/.test(k),ob=o=>o&&typeof o==='object'&&!Array.isArray(o)?o:{},pilih=(o,f,g)=>Object.fromEntries(Object.entries(ob(o)).filter(([k])=>f(k)).map(([k,v])=>[k,g(v)]));
  S.mark=(Array.isArray(d.mark)?d.mark:[]).filter(k=>typeof k==='string'&&ay(k));S.catat=pilih(d.catat,ay,v=>String(v).slice(0,3000));S.baca=pilih(d.baca,tg,v=>({n:+v?.n||0,d:+v?.d||0}));S.ibadah=pilih(d.ibadah,tg,v=>pilih(v,k=>/^[a-z]+$/.test(k),Boolean));
  if(Array.isArray(d.last)&&ay(d.last.join(':')))S.last=d.last.map(Number);for(const k of['tAyat','target'])if(+d[k]>0)S[k]=Math.min(2000,Math.round(+d[k]));S.utang=Math.max(0,Math.round(+d.utang||0));if(KOTA.some(k=>k[0]===d.kota)){S.kota=d.kota;S.lok=null}if(['auto','putih','hitam'].includes(d.tema))S.tema=d.tema;
  simpan();terapkanTema();kotaAtas();dlg.close();gambar(1);pesan('Data dipulihkan')};
