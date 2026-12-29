// Warna tajwid. Aturan dibaca langsung dari teks Mushaf Standar Indonesia (Kemenag), lalu tiap huruf diberi kelas warna.
// [kode, nama, kelompok, panjang/cara baca, penjelasan, contoh [surah, ayat]]
const TAJ={gh:['Ghunnah','Dengung','Tahan 2 harakat','Nun atau mim bertasydid. Suaranya didengungkan lewat hidung.',[114,1]],
 ik:['Ikhfa','Nun mati dan tanwin','Samar, dengung 2 harakat','Nun mati atau tanwin bertemu salah satu dari 15 huruf ikhfa. Suara nun disamarkan ke huruf berikutnya.',[113,2]],
 iq:['Iqlab','Nun mati dan tanwin','Berubah jadi mim, dengung 2 harakat','Nun mati atau tanwin bertemu ba. Suara nun berganti menjadi mim.',[104,4]],
 ig:['Idgham bighunnah','Nun mati dan tanwin','Melebur dengan dengung 2 harakat','Nun mati atau tanwin bertemu ya, nun, mim, atau wau di kata berikutnya.',[111,1]],
 il:['Idgham bilaghunnah','Nun mati dan tanwin','Melebur tanpa dengung','Nun mati atau tanwin bertemu lam atau ra.',[104,1]],
 is:['Ikhfa syafawi','Mim mati','Bibir rapat ringan, dengung','Mim mati bertemu ba.',[105,4]],
 im:['Idgham mimi','Mim mati','Melebur dengan dengung','Mim mati bertemu mim.',[106,4]],
 qa:['Qalqalah','Pantulan','Dipantulkan','Huruf qaf, tha, ba, jim, atau dal yang mati, atau dibaca mati saat berhenti.',[112,1]],
 mw:['Mad wajib muttasil','Mad','4 sampai 5 harakat','Huruf mad bertemu hamzah dalam satu kata.',[110,1]],
 mj:['Mad jaiz munfasil','Mad','2 sampai 5 harakat','Huruf mad bertemu hamzah di kata berikutnya.',[108,1]],
 ml:['Mad lazim','Mad','6 harakat','Huruf mad bertemu tasydid atau sukun asli, juga pada huruf pembuka surah.',[1,7]],
 ma:['Mad aridh lissukun','Mad','2, 4, atau 6 harakat','Huruf mad sebelum huruf terakhir yang dimatikan karena berhenti.',[1,2]],
 mt:['Mad thabi\'i','Mad','2 harakat','Mad biasa, huruf dipanjangkan dua ketukan.',[108,3]],
 id:['Idgham lain','Huruf mati','Melebur ke huruf berikutnya','Huruf mati yang sama, setempat, atau berdekatan keluarnya melebur ke huruf sesudahnya.',[2,256]],
 sy:['Alif lam syamsiyah','Alif lam','Lam tidak dibaca','Alif lam bertemu huruf syamsiyah. Lam melebur ke huruf sesudahnya.',[91,1]]};
const TJ_IK='تثجدذزسشصضطظفقك',TJ_QA='قطبجد',TJ_PASANG=['دت','تد','تط','طت','ذظ','ثذ','بم','قك','لر'],TJ_IZH=/^(دنيا|بنيان|قنوان|صنوان)/;
// pecah teks menjadi gugus: satu huruf dengan semua tandanya, atau satu spasi
const gugusT=t=>{const G=[];for(const c of t){const k=c.codePointAt(0),tanda=k>=0x64b&&k<=0x65f||k===0x670||k>=0x6d6&&k<=0x6dc||k>=0x6df&&k<=0x6e4||k>=0x6e7&&k<=0x6e8||k>=0x6ea&&k<=0x6ed||k===0x8d6||k===0x6db;if(tanda&&G.length)G.at(-1).t+=c;else G.push({h:c,t:'',c:''})}return G};
const uraiT=teks=>{const G=gugusT(teks),n=G.length,huruf=g=>g&&/[\u0621-\u064a\u0671]/.test(g.h)&&g.h!=='ـ'||g?.h==='ـ'&&/\u0654/.test(g.t),H='\u064e\u064f\u0650\u064b\u064c\u064d\u0657\u0656\u0670',ada=(g,s)=>g&&[...s].some(c=>g.t.includes(c));
  const L=G.map((g,i)=>huruf(g)?i:-1).filter(i=>i>=0),pos=new Map(L.map((i,p)=>[i,p])),brk=i=>G[L[pos.get(i)+1]]&&L[pos.get(i)+1],akhir=L.at(-1);
  const hamzah=g=>g&&('ءأإؤئ'.includes(g.h)||g.t.includes('\u0654')||g.t.includes('\u0655')||g.h==='ا'&&ada(g,'\u064e\u064f\u0650\u0670\u064b\u064c\u064d\u0657\u0656')),awalK=i=>{for(let j=i-1;j>=0;j--){if(G[j].h===' ')return true;if(huruf(G[j]))return false}return true};
  const beri=(i,c)=>{if(i!=null&&i>=0&&!G[i].c)G[i].c=c},stop=i=>{for(let j=i;j<n&&!(j>i&&huruf(G[j]));j++)if(/[\u06d8]/.test(G[j].t+G[j].h))return true;return false};
  for(const i of L){const g=G[i],tan=ada(g,'\u064b\u064c\u064d')||(g.t.includes('\u0657')||g.t.includes('\u0656'))&&false,suk=g.t.includes('\u0652')||g.t.includes('\u06e1'),nm=g.h==='ن'&&suk;let j=brk(i);
    // tanwin fathah diikuti alif atau ya yang tidak dibaca
    if(tan&&j!=null&&'اى'.includes(G[j].h)&&!ada(G[j],H)&&!awalK(j))j=brk(j);
    if((nm||tan||g.t.includes('\u06e2'))&&j!=null&&!stop(i)){const b=G[j],x=b.h,lain=awalK(j)||tan;
      if(g.t.includes('\u06e2')||x==='ب'){beri(i,'iq');beri(j,'iq')}
      else if(hamzah(b)||x==='ا'){}
      else if('ينمو'.includes(x)){if(lain){beri(i,'ig');beri(j,'ig')}}
      else if('لر'.includes(x)){if(lain){beri(i,'il');beri(j,'il')}}
      else if(TJ_IK.includes(x)){beri(i,'ik');beri(j,'ik*')}}
    if(g.h==='م'&&suk&&j!=null&&!stop(i)){if(G[j].h==='م'){beri(i,'im');beri(j,'im')}else if(G[j].h==='ب'){beri(i,'is');beri(j,'is')}}
    if((g.h==='ن'||g.h==='م')&&g.t.includes('\u0651')&&(!g.c||g.c==='ik*'))g.c='gh';
    if(suk&&!g.c&&!'نم'.includes(g.h)&&j!=null&&awalK(j)&&G[j].t.includes('\u0651')&&!hamzah(G[j])&&(G[j].h===g.h||TJ_PASANG.includes(g.h+G[j].h))){g.c='id';beri(j,'id')}
    else if(suk&&!g.c&&j!=null&&!awalK(j)&&TJ_PASANG.includes(g.h+G[j].h)&&G[j].t.includes('\u0651')){g.c='id';beri(j,'id')}
    if(TJ_QA.includes(g.h)&&(suk||i===akhir)&&(!g.c||g.c==='ik*'))g.c='qa';
    if(g.h==='ل'&&!g.t&&pos.get(i)>0&&j!=null&&G[j].t.includes('\u0651')){const a=L[pos.get(i)-1];if((G[a].h==='ا'||G[a].h==='ل')&&!g.c&&!(G[j].h==='ل'&&G[j].t.includes('\u0670')))g.c='sy'}
    // mad
    const s=pos.get(i)>0?G[L[pos.get(i)-1]]:null,vok=g.h==='ا'&&!ada(g,H)&&!suk&&s&&ada(s,'\u064e')||g.h==='و'&&suk&&s&&ada(s,'\u064f')||'يى'.includes(g.h)&&suk&&s&&ada(s,'\u0650')||g.t.includes('\u0670')||g.t.includes('\u0657')||g.t.includes('\u0656')||g.h==='ى'&&!ada(g,H)&&!suk&&s&&ada(s,'\u064e');
    if(g.t.includes('\u06e4')){const j2=j!=null&&!awalK(j)&&'اىيو'.includes(G[j].h)&&!hamzah(G[j])&&!ada(G[j],H)&&!G[j].t.includes('\u0651')&&!G[j].t.includes('\u0652')?brk(j):j,h=j2!=null&&hamzah(G[j2])&&!awalK(j2)&&!awalK(j);g.c=h?'mw':'ml'}
    else if(g.t.includes('\u0653'))g.c='mj';
    else if(vok&&!(g.h==='ا'&&(j==null||awalK(j)&&!ada(G[j],H)&&G[j].h==='ا'))){if(g.h==='ا'&&g.t.includes('\u06e0'))continue;const b=j!=null?G[j]:null;if(b&&!ada(b,H)&&!b.t.includes('\u0652')&&awalK(j)&&b.h==='ا'&&!b.t)continue;if(!g.c||g.c==='ik*')g.c=j===akhir&&!ada(G[akhir],'\u064b')&&!('اى'.includes(G[akhir].h)&&!ada(G[akhir],H))?'ma':'mt'}
  }
  for(const g of G)if(g.c==='ik*')g.c='';
  return G};
const simpanT=new Map();
const twj=t=>{if(!S.tajwid)return esc(t);let o=simpanT.get(t);if(o)return o;o='';let k='';for(const g of uraiT(t)){if(g.c!==k){if(k)o+='</i>';k=g.c;if(k)o+=`<i class="tj w-${k}">`}o+=esc(g.h+g.t)}if(k)o+='</i>';if(simpanT.size>900)simpanT.clear();simpanT.set(t,o);return o};
