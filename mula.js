'use strict';
const pilihRN=el('pilih'),talian=el('talian');
const duniaRN=Dunia((status,id)=>{talian.hidden=false;talian.textContent='P'+id+'  /  '+status},(k,v)=>audioRN.send(k,v));
const bacaRN=rn.input,kirimRN=rn.event;
rn.input=k=>k>=1000?duniaRN.input(k):bacaRN(k);
let terhalang51=false;
function gagalMasuk51(){
 // Unity sudah menyemak simpanan tempatan dan pengesahan watak pada peranti.
 terhalang51=true;
 el('status').textContent='Simpanan awan belum dapat disemak. Periksa sambungan dan cuba lagi. Jangan padam data laman.';
 el('muat').hidden=false;
 el('p').hidden=true;
 const cuba=el('cuba48');cuba.textContent='Cuba lagi';cuba.hidden=false;cuba.focus();
}
let siap39;const mula39=new Promise(ok=>{siap39=ok});const pos38={kunci:true};let sedia28=false;rn.event=(k,v)=>{if(k===511&&v===1){gagalMasuk51();return}if(k===0&&siap39){siap39();siap39=null}if(k===0&&!v&&playing&&el('tel').open){pos38.kunci=true;queueMicrotask(()=>{if(el('tel').open)el('tel').close()})}if(k===393){queueMicrotask(()=>window.rnNiaga39?.());return}if(k===383){queueMicrotask(()=>window.rnStor38?.());return}if(k===380){pos38.x=v;return}if(k===381){pos38.z=v;return}if(k===382){Object.assign(pos38,{lapang:!!(v&16),bebas:!!(v&1),kedai:!!(v&2),kunci:!!(v&4),kem:!!(v&8)});return}if(k===0&&v===1&&!sedia28&&window.pemainRN){sedia28=true;document.body.classList.add("dalam31");el('buka24').hidden=true;queueMicrotask(()=>window.rnDuniaGM?.())}return k===88?queueMicrotask(()=>window.rnPulih38?.()):k>=1000?duniaRN.event(k,v):kirimRN(k,v)}; 
window.addEventListener('pagehide',()=>duniaRN.leave());
window.addEventListener('pageshow',e=>{if(e.persisted)duniaRN.start()});
el('menu').onclick=()=>{if(!playing||confirm('Kembali ke pilihan dunia? Kemajuan misi di luar kota belum disimpan.'))location.reload()};
const tempatan31=['localhost','127.0.0.1'].includes(location.hostname);
const akaun31=el('akaun31'),rnHos47=duniaRN.hos();
let adaGM=false,profil31='',tetamu47='';
function dapat47(){
 const k='sentosa.rimba481.tetamu';
 let s=localStorage.getItem(k);
 if(!s){s='rn47_'+Array.from(crypto.getRandomValues(new Uint8Array(32)),v=>v.toString(16).padStart(2,'0')).join('');localStorage.setItem(k,s)}
 if(!/^rn47_[0-9a-f]{64}$/.test(s))throw Error('Sesi peranti tidak sah');
 return s
}
async function panggil47(path,opts={}){
 if(!/^\/api\/(sesi|tetapan|pasar38|awan38)$/.test(path)||!tetamu47)throw Error('Perlu sesi tetamu.');
 const headers=new Headers(opts.headers);headers.set('x-rn47',tetamu47);
 headers.set('apikey',rnHos47.awam);
 return fetch(rnHos47.api+'/functions/v1/sentosa-rimba50/'+path.slice(5),{...opts,headers,redirect:'error',credentials:'omit'})
}
function hadMasa51(ms){
 if(typeof AbortSignal!=='undefined'&&typeof AbortSignal.timeout==='function')return AbortSignal.timeout(ms);
 const c=new AbortController();setTimeout(()=>c.abort(),ms);return c.signal;
}

// Semua pindahan mempunyai UUID yang disimpan oleh Unity sebelum dihantar.
// Bacaan dan operasi berulang tidak boleh memberikan lebih daripada satu resit.
window.tanah52=async function(teks,tiket){
 let j={tunggu:true}
 try{
  const d=JSON.parse(teks)
  if(!tetamu47||!sedia28||!window.pemainRN)throw Error()
  const a=await fetch(rnHos47.api+'/functions/v1/sentosa-tanah52',{
   method:'POST',headers:{'Content-Type':'application/json','x-rn47':tetamu47,apikey:rnHos47.awam},
   signal:hadMasa51(13000),credentials:'omit',redirect:'error',body:teks
  })
  if(a.ok)j=await a.json()
  else if(a.status===400&&d.aksi!=='lihat'){
   const v=await a.json()
   if(v.ralat==='Semak barang dan lokasi.')j={urus:d.urus,aksi:d.aksi,ralat:'Lokasi tidak sah. Semak beg anda.'}
  }
 }catch{}
 if(window.pemainRN)window.pemainRN.SendMessage('Sentosa','TerimaTanah52',JSON.stringify({...j,tiket}))
}

async function bacaMasuk51(){
 // Ulang bacaan sahaja. Pembayaran, jual beli dan simpanan tidak dihantar semula.
 for(const ms of [9000,14000]){
  let a,d;
  if(ms===14000){
   el('status').textContent='Sambungan terganggu. Menyemak simpanan sekali lagi…';
   await new Promise(siap=>setTimeout(siap,650));
  }
  try{
   a=await panggil47('/api/awan38',{cache:'no-store',signal:hadMasa51(ms)});
   if(a.ok)d=await a.json();
  }catch(e){
   if(ms===9000&&e.name!=='SyntaxError')continue;
   throw e;
  }
  if(ms===9000&&a.status>=500&&a.status<600)continue;
  if(!a.ok||!d||!Number.isSafeInteger(d.versi)||d.versi<0)throw Error('Simpanan belum disahkan.');
  if(d.versi===0&&!('data' in d))return '';
  if(!d.versi||typeof d.data!=='string'||!d.data.trim())throw Error('Salinan awan tidak lengkap.');
  return padanAwan48(d);
 }
}
// Medan aksesori wujud pada peranti. Pelayan sedia ada mengesahkan rekod v47.
function asing48(data){
 const r=JSON.parse(data);
 if(!Object.hasOwn(r,'migrasi48')&&!Object.hasOwn(r,'hias48'))return {data};
 const h=r.hias48;
 if(h!=null&&(!Array.isArray(h)||![0,3].includes(h.length)||!h.every((v,i)=>v===-1||v===158+i)))throw Error('Semak pilihan aksesori sebelum menyimpan.');
 const rupa={hias48:h||[],migrasi48:r.migrasi48===true};
 // v49 menyimpan slot bersama hak milik di awan.
 return {data:JSON.stringify(r),rupa};
}
function kunciRupa48(){return 'sentosa.aksesori48.'+profil31}
function simpanRupa48(d,rupa){
 if(!rupa||!Number.isSafeInteger(d.versi)||!Number.isSafeInteger(d.masa))return false;
 try{
  localStorage.setItem(kunciRupa48(),JSON.stringify({versi:d.versi,masa:d.masa,rupa}));
  return true;
 }catch{return false}
}
function padanAwan48(d){
 if(window.tanahMasa52>0&&d.masa&&d.masa>=window.tanahMasa52)return JSON.stringify({...JSON.parse(d.data),transaksi52:window.tanahMasa52});
 if(!d.versi||!d.data||Array.isArray(JSON.parse(d.data).hias48))return d.data;
 try{
  const s=JSON.parse(localStorage.getItem(kunciRupa48()));
  if(!s||s.versi!==d.versi||s.masa!==d.masa||!Number.isSafeInteger(s.masa))return d.data;
  const {hias48,migrasi48}=s.rupa,r=JSON.parse(d.data);
  if(!Array.isArray(hias48)||![0,3].includes(hias48.length)||!hias48.every((v,i)=>v===-1||v===158+i))return d.data;
  return JSON.stringify({...r,hias48,migrasi48:migrasi48===true});
 }catch{return d.data}
}

el('cuba48').onclick=()=>location.reload();
el('seniKredit').onclick=()=>el('sumberSeni').showModal();el('kembaliSeni').onclick=()=>el('sumberSeni').close();
let dalam47=false;
el('kota').onclick=async e=>{
 e.preventDefault();
 if(dalam47)return;
 dalam47=true;
 try{
  tetamu47=dapat47();
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('Tetamu-Netlify47/'+tetamu47.slice(5)));
  profil31=Array.from(new Uint8Array(digest),v=>v.toString(16).padStart(2,'0')).join('');
 }catch{
  dalam47=false;akaun31.textContent='Semak storan pelayar';el('halangan48').hidden=false;el('halangan48').textContent='Buka pautan dalam pelayar biasa dan benarkan simpanan laman. Jangan padam data laman.';return;
 }
 akaun31.hidden=true;



 e.preventDefault();pilihRN.hidden=true;el('dunia').hidden=false;
 try{if(window.siapkanRN)await window.siapkanRN();
 'use strict';
const statusRN=el('status');
function gagal(msg){el("cuba48").hidden=false;el('muat').hidden=false;statusRN.textContent='Permainan tidak dapat dibuka. Pastikan WebGL 2 tersedia dan muat semula halaman.';console.error(msg)}
const sumber=window.failRN||{dataUrl:'Dunia.data.unityweb?v=52',frameworkUrl:'Dunia.framework.js.unityweb?v=52',codeUrl:'Dunia.wasm.unityweb?v=52'};
const tetap29=location.search.includes("penuh"),rendah29=location.search.includes("ringan");
let skala29=tetap29?Math.min(2,devicePixelRatio):rendah29?.72:matchMedia("(pointer:coarse)").matches?.8:1;
function saiz29(){let hMin=playing?(tetap29?540:Math.round(385+155*Math.max(0,Math.min(1,(skala29-.67)/.33)))):670;const skrin=Math.max(1,canvas.clientHeight),asas=Math.min(1.85,Math.max(1.5,devicePixelRatio),540/skrin);let k=playing?(tetap29?skala29:Math.max(.78,Math.min(1.65,hMin/skrin),Math.max(1,asas)*skala29)):Math.max(1,Math.min(2,Math.max(!tetap29&&skrin>=620?1.22:1.5,devicePixelRatio,670/skrin)));let w=2*Math.round(canvas.clientWidth*k/2),h=2*Math.round(canvas.clientHeight*k/2);if(w&&h&&(canvas.width!==w||canvas.height!==h)){canvas.width=w;canvas.height=h}}
window.saiz36=()=>requestAnimationFrame(saiz29);saiz29();new ResizeObserver(saiz29).observe(canvas);
function kawal29(){
 let mula=performance.now(),bil=0,lemah=0,baik=0,jimat=false;
 function nilai(now){
 if(!playing||document.hidden){mula=now;bil=lemah=baik=0}
 else if(++bil&&now-mula>1800){
 let fps=1000*bil/(now-mula);lemah=fps<31?lemah+1:0;baik=fps>50?baik+1:0;
 if(!jimat&&lemah>=2&&(skala29<=.89||fps<24)){jimat=true;window.pemainRN.SendMessage("Sentosa","Jimat33","1")}else if(jimat&&baik>=3&&skala29>=.96){jimat=false;window.pemainRN.SendMessage("Sentosa","Jimat33","0")}
 if(lemah>=2||baik>=3){
 let baru=Math.min(1,Math.max(.67,skala29+(lemah>=2?-.13:.08)));
 if(Math.abs(baru-skala29)>.005){skala29=baru;saiz29();console.log("Skala paparan "+Math.round(100*baru)+"%")}
 lemah=baik=0;}
 bil=0;mula=now;}
 requestAnimationFrame(nilai)}
 requestAnimationFrame(nilai)}
const cfg={...sumber,matchWebGLToCanvasSize:false,companyName:'Kota Sentosa',productName:'Rimba Nusa - Sentosa Net47',productVersion:'0.48',devicePixelRatio:1,autoSyncPersistentDataPath:true,showBanner:(msg,t)=>{if(t==='error')gagal(msg);else console.warn(msg)}};
if(typeof createUnityInstance!=='function')gagal('Pemuat tiada');else
createUnityInstance(canvas,cfg,v=>{el('p').value=v;statusRN.textContent='Memuatkan Kota Sentosa · '+Math.round(100*v)+'%'}).then(async u=>{await Promise.race([mula39,new Promise((_,g)=>setTimeout(()=>g(Error('Tidak dapat memulakan dunia.')),45000))]);window.pemainRN=u;if(profil31)u.SendMessage("Sentosa","Profil31",profil31);let salinan39=''
if(location.protocol!=='file:'){
 try{
 statusRN.textContent='Menyemak simpanan tetamu…';
 salinan39=await bacaMasuk51()
 }catch(e){
 el('beritaGM').textContent='Awan tidak dapat dicapai. Semak simpanan dahulu.';salinan39='ralat';
 }
}
u.SendMessage('Sentosa','Masuk39',salinan39)
if(terhalang51)return;
if(rendah29)u.SendMessage("Sentosa","Jimat33","1");else if(!tetap29)kawal29();el('muat').hidden=true;canvas.focus()}).catch(gagal);




 }catch(err){el('cuba48').hidden=false;el('status').textContent='Gagal memuatkan permainan. Gunakan pelayar terkini.';console.error(err)}
};

;(()=>{
const panel=el('tel'), maklum=s=>el('maklum').textContent=s
let sesi=null,tabTel='daerah',v=-1,bisu=false,voice='',rakaman,aliran,mode=false,masa=0

function lihat(id,ya){el(id).hidden=!ya}
const papar=(id,teks)=>el(id).textContent=teks
function aksi(id,fn){el(id).onclick=async()=>{if(mode)return;mode=true;maklum('');try{await fn()}catch(e){maklum(e.message||'Cuba semula.')}finally{mode=false}}}








let kebalAktif=false,hadKebal=0;
function modKebal(v){
 kebalAktif=!!v;
 const butang=el('kebal27');
 butang.textContent='Mod kebal · '+(kebalAktif?'Aktif':'Mati');
 butang.setAttribute('aria-pressed',String(kebalAktif));
 window.pemainRN?.SendMessage('Sentosa','KuasaTempatan',kebalAktif?'1':'0');
}
aksi('kebal27',async()=>{
 if(kebalAktif){modKebal(false);return}
 await urusGM();
 if(adaGM&&window.pemainRN)modKebal(true);
});
setInterval(async()=>{if(!kebalAktif)return;
 if(!profil31||!adaGM||Date.now()>hadKebal){modKebal(false);return;}
 if(hadKebal-Date.now()<30000&&!mode){try{await urusGM()}catch{modKebal(false)}}
},10000);
let versiGM=-1,versiDilihat=-1
const lalaiMasa43={respawnZombi:90,respawnPenyamun:180,respawnUpahan:180,respawnHaiwan:180}
function tempoh43(k){
 const input=el("gm"+k),n=input.valueAsNumber,m=Math.floor(n/60),s=n%60
 const sah=Number.isInteger(n)&&n>=10&&n<=1800
 input.setCustomValidity(sah?"":"Masukkan nombor bulat dari 10 hingga 1,800 saat.")
 el("tempoh"+k).textContent=sah?[m?m+" min":"",s?s+" saat":""].filter(Boolean).join(" "):"10-1,800 saat"
}
for(const k of Object.keys(lalaiMasa43))el("gm"+k).addEventListener("input",()=>tempoh43(k))
const medanGM=[...Object.keys(lalaiMasa43),'hujan','ancaman','susut','benteng','ganjaran','petrol','fauna','malam','berita','pandang','bina','jatuh','pvp','siang','gelap38','gugur','rompak','lindung']
const labelGM=['Zombi (saat)','Penyamun (saat)','Askar upahan (saat)','Haiwan (saat)','Cuaca','Ancaman','Lapar dan dahaga (%)','Ketahanan benteng (%)','Ganjaran','Petrol','Hidupan','Malam Berdarah','Pengumuman','Tukar perspektif','Bina kem bebas','Jatuh semua barang','PvP luar zon selamat','Siang (minit)','Malam (minit)','Peti udara (minit)','Had serbuan (%)','Perlindungan (jam)']
function bacaGM(d){return medanGM.map((k,i)=>labelGM[i]+'  '+(['malam','pandang','bina','jatuh','pvp'].includes(k)?(d[k]?'Ya':'Tidak'):k==='hujan'?['Ikut pelayan','Cerah','Hujan','Mendung','Ribut'][d[k]]:String(d[k]??'Tiada'))).join('\n')}
function sebarGM(d){
 if(!window.pemainRN||d.versi<=versiDilihat)return
 window.pemainRN.SendMessage('Sentosa','AturGM',JSON.stringify(d));versiDilihat=d.versi
 papar('beritaGM',d.berita?'GM · '+d.berita:'')
}
async function semakGM(){if(!sedia28)return;
 if(!window.pemainRN||document.hidden)return
 try{if(location.protocol!=='file:')sebarGM((await baca34()).kini)}catch{if(versiDilihat<0)papar('beritaGM','Tetapan setempat digunakan sementara.')}
}
window.rnDuniaGM=semakGM
setInterval(semakGM,60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)semakGM()})
function isiGM(d){d={...lalaiMasa43,siang:25,gelap38:15,gugur:15,rompak:10,lindung:24,susut:100,benteng:100,...d};for(let k of medanGM){let e=el('gm'+k);if(['malam','pandang','bina','jatuh','pvp'].includes(k))e.checked=d[k]??(k!=="malam");else e.value=d[k]}
 for(const k of Object.keys(lalaiMasa43))tempoh43(k)
}
async function baca34(tetapan=null){
 const res=await panggil47('/api/tetapan',tetapan?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({tetapan,asal:versiGM})}:{cache:'no-store'});
 if(!res.ok){if([401,403].includes(res.status)){adaGM=false;modKebal(false);paparan()}throw Error(res.status===409?'Tetapan sudah berubah. Tekan Muat semula.':'Tidak dapat mengesahkan tetapan GM.')}
 const a=await res.json();if(a.saat)window.pemainRN?.SendMessage('Sentosa','Waktu38',String(a.saat));return a;
}
async function urusGM(tetapan=null){
 let a=await baca34(tetapan);adaGM=a.gm===true;if(!adaGM)modKebal(false);else hadKebal=Date.now()+80000;lihat('masukGM',adaGM)
 if(!adaGM){lihat('panelGM',false);return}
 versiGM=a.kini.versi;isiGM(a.kini);sebarGM(a.kini)
 papar('versiGM','Versi '+versiGM+' · Perubahan melibatkan semua pemain Selepas Kiamat yang menggunakan versi ini. Kemas kini setiap minit.')
 let log=el('sejarahGM');log.replaceChildren()
 for(let h of a.log||[]){let b=document.createElement('button');b.textContent='Versi '+h.versi+'   /   '+new Date(h.masa).toLocaleString('ms-MY');b.onclick=()=>{isiGM(h.data);maklum('Pratonton versi '+h.versi+'. Belum diterapkan.');panel.scrollTop=0};log.append(b)}
}
aksi('masukGM',async()=>{if(!adaGM)return;await urusGM();if(adaGM){tabTel='gm';paparan();panel.scrollTop=0}})
aksi('segarGM',()=>urusGM())
el('borangGM').onsubmit=async e=>{
 e.preventDefault();if(!profil31||!adaGM||mode)return
 let d={};for(let k of medanGM){let t=el('gm'+k);d[k]=['malam','pandang','bina','jatuh','pvp'].includes(k)?t.checked:k==='berita'?t.value.trim():Number(t.value)}
 if(d.gugur&&d.gugur<5||d.rompak&&d.rompak<10){maklum('Peti udara perlu sekurang-kurangnya 5 minit dan serbuan sekurang-kurangnya 10%. Pilih 0 untuk menutupnya.');panel.scrollTop=0;return}
 if(!confirm('Terapkan kepada semua pemain Selepas Kiamat?\n\n'+bacaGM(d)))return
 mode=true
 try{await urusGM(d);maklum(adaGM?'Tetapan disimpan.':'Akses ditolak.')}catch(err){maklum(err.message)}finally{mode=false;panel.scrollTop=0}
}

window.rnHal38=x=>{tabTel=x;paparan();panel.scrollTop=0};function paparan(){lihat('dalam38',['pasar38','klan38','awan38'].includes(tabTel));for(const i of ['pasar38','klan38','awan38'])el(i).setAttribute('aria-pressed',String(i===tabTel));
 el('tel').querySelector('h3').textContent=tabTel==='gm'&&adaGM?'Panel GM':tabTel==='pasar38'?'Pasar pemain   /   Lot 09':'RimbaChat';
 if(!profil31){if(kebalAktif)modKebal(false);adaGM=false;versiGM=-1}lihat("masukGM",!!profil31&&adaGM);lihat("panelGM",tabTel==="gm"&&!!profil31&&adaGM);
 lihat('daerahTel',tabTel==='daerah');lihat('panduan24',tabTel==='buku');lihat('logTel',(tabTel==='awan'||tabTel==='klan')&&!sesi);lihat('simpananTel',tabTel==='awan'&&!!sesi);lihat('kumpulanTel',tabTel==='klan'&&!!sesi)
}
async function halaman(x){tabTel=x;paparan()}















aksi('telefon',async()=>{if(!window.pemainRN)throw Error('Tunggu permainan dimuatkan.');document.exitPointerLock?.();clearPad();window.pemainRN.SendMessage('Sentosa','Telefon','buka');panel.showModal();await halaman('daerah')})
el('tutupTel').onclick=()=>panel.close()
panel.onclose=()=>{clearPad();window.pemainRN?.SendMessage("Sentosa","Telefon","tutup");aliran?.getTracks().forEach(t=>t.stop());canvas.focus()}
aksi('buka24',()=>{if(!sedia28){panel.showModal();tabTel='buku';paparan()}});aksi('dekatTel',()=>halaman('daerah'));


























function catat(n,t){if(bisu)return;let b=el('perbualan'),p=document.createElement('p');p.textContent='P'+n+' · '+t;b.append(p);while(b.childElementCount>25)b.firstChild.remove();b.scrollTop=b.scrollHeight;if(!panel.open)papar('telefon','Telefon *')}
window.rnTeks=catat
panel.addEventListener('click',()=>papar('telefon','Telefon'))
function kirim(t){if(Date.now()-masa<1700)throw Error('Tunggu dua saat.');if(!duniaRN.kirim(t))throw Error('Masuk permainan dan tunggu sambungan dahulu.');masa=Date.now()}
aksi('hantarTel',()=>{let t=el('teksTel').value.trim();if(t){kirim(t);el('teksTel').value=''}})
aksi('sosTel',()=>kirim(null))
aksi('senyapTel',()=>{bisu=!bisu;papar('senyapTel',bisu?'Aktifkan mesej':'Senyapkan daerah')})
})()
;(()=>{const buku=[["Dunia yang kekal","Tekan P untuk tukar perspektif dan U untuk membina kem dengan 3 kayu dan 1 besi di tanah lapang. Buka Ikhtiar dengan Y atau butang di atas. Pilih Masuk kempen di pos untuk mengikuti kisah Suri. Simpanan peranti dikemas kini di kota dan dunia terbuka. Dalam Beg, pilih barang dan tekan Jatuhkan. Lima minit pertama hanya anda boleh kutip. Selepas itu pemain lain boleh kutip juga. Tekan E atau Guna dekat bungkusan. Gunakan Telefon → Awan untuk menyimpan isi beg. Bungkusan di tanah tidak disalin ke awan.","Kedua-dua dunia menggunakan profil berasingan. Kem peribadi dan stor klan diurus berasingan."],["Hari pertama di Dusun Tualang","Pilih jantina, muka, rambut, saiz, misai atau janggut, cermin mata, pakaian dan kerjaya. Pemain lama terus menyambung watak.","Cari khemah berbendera merah. Kalahkan semua 2 hingga 7 penyamun bersenjata, kemudian dekati peti dan tekan E atau Guna. Setiap pemain boleh mengambil barang sekali. Peti dunia terbuka kekal selama 100 saat."],["Tutorial dan buku panduan","Pilih Panduan atau Panduan 24 bab di menu utama. Mulakan kempen di Gerbang Utara dan cari peti jingga.","Selepas mencipta watak, ikuti latihan di Dusun Tualang atau langkau untuk terus ke dunia terbuka."],["Peta 13 × 13 km","Tekan M untuk peta dan arah perjalanan. Teroka sendiri atau ikuti SOS harian. Untuk membantu mangsa, bawa balutan ke kereta di utara pos bertanda. Kawasan sekitar dimuatkan semasa anda bergerak. Peti udara ditanda ungu.","Dekati pintu untuk membukanya. Terus berjalan di tangga untuk naik atau turun. Hanya tangga pos memerlukan E atau Guna. Buka peta untuk menjejak Pedagang Misteri luar yang berpindah setiap 40 minit. Kedai persinggahan menjual tiga barang rawak setiap pusingan."],["Kota Sentosa dan cahaya Sentinel","Di Jalan Meranti, masuk melalui ruang tengah kedai dan tekan E di rak. Pilih satu barang, satu timbunan atau Ambil semua. Baki kekal pada rak watak anda hingga jam 5 pagi dalam permainan. Cari ubat di hospital, komponen di bengkel dan peluru di pos pertahanan.","Gangguan bekalan Sentinel oleh GM belum tersedia."],["Orang asing, rakan dan Klan","Buka Telefon → Klan di darat di luar zon selamat. Daftarkan tapak atau masukkan kod jemputan. Dekati tanda kem dalam jarak 8 m untuk mengurus stok.","Pangkat, pakatan dan pengurusan ahli terperinci belum tersedia."],["Suara, telefon dan bantuan","Gunakan Telefon → Daerah untuk mesej atau lokasi SOS. Kongsi kod jemputan klan hanya dengan rakan yang dipercayai.","Tiada sembang suara langsung mengikut jarak."],["Beg dan slot","Tekan Tab atau sentuh Beg. Seret item ke slot sepadan atau pilih Pakai. Pilih Simpan ke beg untuk menanggalkan. Watak hanya dipilih ketika mula bermain. Pakaian dan kelengkapan boleh ditukar.","Tekan 1, 2 atau 3 untuk memilih senjata. Naik taraf beg di Jahitan Salmah."],["Apa yang dibawa ke luar kota","Beli di kedai senjata dalam zon selamat selepas cukup Kupang dan tewaskan zombi. Gunakan slot 1–3 dan tekan R untuk isi peluru. Ada lapan tahap. Legenda dan Platinum hanya berpeluang diperoleh melalui kem, bos dan peti udara.","155 senjata dalam 12 kategori menggunakan enam kumpulan peluru. Gunakan Meja kerja di kedai senjata untuk membaiki senjata dengan besi. Senjata yang serasi boleh dipasang pejera optik, peredam bunyi dan kelopak besar. Keadaan 25% atau kurang melambatkan serangan."],["Jangkitan, kematian dan hidup semula","Di luar zon selamat, PvP aktif jika dibenarkan GM. Apabila mati, bekalan, senjata milik pemain, peluru, perisai dan tunai masuk ke beg jingga jika tetapan jatuh aktif. Tekan E atau Guna dekat beg. Kematian seterusnya mengumpulkan barang di lokasi terbaru.","Tiada zombi menyerupai pemain atau rampasan oleh pemain lain."],["Kesihatan dan kecemasan","Tab untuk minum, makan dan guna penawar. Q untuk balut luka. Pilih Ikhtiar dan Bekalan untuk menghasilkan pembalut, makanan, alat ganti dan penawar menggunakan bahan yang dibawa.","Rawatan setiap anggota dan bantuan ambulans belum tersedia."],["Ancaman di luar tembok","Pelari pantas tetapi rapuh. Perayau biasa berkeliaran bersama Pemburu, Perisai dan Gergasi. Zombi menjejak langkah, enjin dan tembakan. Tunduk untuk mengurangkan bunyi. Tembakan berturut-turut boleh menarik gelombang tambahan. Beralih dari lokasi bunyi untuk mengelak serbuan.","Awasi mutasi bersayap, zombi berkapak dan askar upahan. Zombi lebih kuat pada waktu malam."],["Rumah, tanah dan utiliti","Tekan U atau Kem di tanah lapang. Sediakan 3 kayu dan 1 besi untuk lantai. Naik taraf di Bahan Binaan Jati. Tekan Kem semula untuk menjejaknya.","Satu tapak peribadi. Untuk bunker, lengkapkan kem hingga tahap 5 dan sediakan 3 kayu, 5 besi dan 2 alat ganti."],["Serbuan dan perlindungan harta","Hidupkan penjana untuk mengelakkan kerosakan semasa Malam Berdarah. Baiki kem di pos dengan kayu. Dekati pintu aras bawah di luar zon selamat. Buka Ikhtiar dan pilih Benteng. Sediakan 3 kayu dan 1 besi. Hos mengurus satu benteng yang boleh dipecahkan zombi.","Serbuan melibatkan stok klan dalam talian sahaja. Had asal ialah 10% dengan perlindungan 24 jam selepas serbuan. GM boleh melaras had."],["Dari penjaja kepada pemilik lot","Di kota pilih Rumah → Urus gerai makanan. Tapak berharga 2,000 Kupang. Bekalkan ikan dan hasil kebun. Kutip hasil di gerai.","Jualan berjalan semasa bermain sahaja. Tiada pelan lot tersuai."],["Ekonomi yang digerakkan pemain","Cari papan tanda di Jalan Meranti. Tekan C di dalam premis untuk urusan khusus di situ. Tab membuka beg.","Di Lot 09, tekan C untuk menjual barang kepada pemain lain. Tekan M dan jejak gerai ungu di utara untuk membeli stok rawak atau menjual terus kepada pedagang luar. PvP aktif di luar zon selamat."],["Urus niaga, kerja dan kepercayaan","Tekan K untuk kontrak bekalan. Terima satu, dapatkan dua unit barang dan serah di pos yang ditetapkan.","Pasar pemain memegang barang sehingga dibeli atau dibatalkan. Penjual menerima Kupang walaupun di luar talian."],["Kerjaya dan 30 kemahiran","Pilih satu daripada tiga halaman dalam menu K. Setiap kontrak selesai menambah tiga mata dalam bidangnya. Setiap 20 peningkatan memberi satu mata. Buka Ikhtiar dan pilih Kemahiran untuk menambah muatan beg, meningkatkan rawatan, menjimatkan petrol dan banyak lagi.","30 bidang mempunyai kontrak bekalan. Sebahagian latihan seperti menyelam belum lengkap."],["Ladang, hidupan dan teman","Pergi ke Pusat Hidupan Liar untuk enam habitat. Dekati haiwan dalam jarak 18 meter untuk merekod penemuan. Berhenti di laut dan tekan E untuk memancing. Tekan E sekali lagi ketika ikan menyambar.","60 spesies menggunakan beberapa bentuk asas. Pergerakan haiwan disimulasikan pada peranti sendiri. Pembiakan dan anjing peliharaan belum tersedia."],["Kenderaan dan perjalanan","Cari kenderaan terbiar dan dekati untuk membaikinya dengan 2 alat ganti, 2 besi dan 1 petrol. Tekan V untuk naik atau turun. Berhenti untuk memindahkan barang.","Lokasi parkir, minyak dan muatan disimpan mengikut kenderaan."],["Musim, berita dan kehidupan sosial","Siang 25 minit, malam 15 minit. Masa dan cuaca mengikut pelayan. Bersedia menghadapi langit mendung, hujan dan ribut.","Musim, berita dan sukan belum lengkap."],["Tetapan dunia","Sesi percubaan menggunakan tetapan dunia yang sama untuk semua pemain.","Panel GM laman asal kekal berasingan."],["Sasaran grafik dan bunyi","Menu utama / Tetapan / Sinematik untuk tetapan tertinggi. Hidupkan paparan kadar bingkai dan turunkan kualiti jika tersangkut. Bunyi dan kelantangan boleh dilaras di atas.","Visual masih bergaya 3D. Perincian fotorealistik dan prestasi telefon belum disahkan."],["Keputusan sebelum pembangunan","","Bab ini ialah keputusan reka bentuk. Had rampasan, ekonomi, kos dan sasaran pemain serentak belum dimuktamadkan."]]
let b=el('buku24'),carian=el('cari24')
function lukis(){b.replaceChildren();let q=carian.value.toLowerCase();buku.forEach(([tajuk,cara,had],i)=>{if(![tajuk,cara,had,i+1].join(' ').toLowerCase().includes(q))return;let d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p'),h=document.createElement('small');s.textContent=String(i+1).padStart(2,'0')+'   '+tajuk;s.style.cssText='font-weight:700;padding:10px 0;cursor:pointer;color:#88f2db;border-top:1px solid #35545d';p.textContent=cara;h.textContent=had;h.style.cssText='color:#f8ce92;margin-bottom:10px';d.append(s,p,h);d.open=!!q;b.append(d)})}
carian.oninput=lukis;lukis()})();







// Modul38
;(()=>{
const jenis=['Air minuman','Makanan','Pembalut','Penawar','Kayu','Besi','Kain','Alat ganti','Petrol','Benih','Ikan','Hasil kebun']
const gaya=document.createElement('style')
gaya.textContent=`
#tel[data-lot="09"] nav{display:none}#tel[data-lot="09"] h3{color:#ffc47f}#tel[data-lot="09"] .pil38{padding:5px 10px;color:#fff}#tel[data-lot="09"] .kad38{border-left:3px solid #dfa05e}
#tel nav button[aria-pressed=true], #tel #dalam38 button.pilih38{background:#ffac42;color:#171512}
#tel #dalam38{line-height:1.4;font-size:clamp(16px,2.4vmin,18px)}
#dalam38 .kad38{border:1px solid #41434a;padding:12px;margin:10px 0;background:#1b1e23;border-radius:9px}
#dalam38 .bar38{display:flex;flex-wrap:wrap;gap:7px;align-items:center;justify-content:space-between}
#dalam38 .bar38>span{flex:1;min-width:128px;overflow-wrap:anywhere}
#tel #dalam38 h4{margin:0 0 6px;font-size:1.12em;line-height:1.35;color:#ffb763}
#tel #dalam38 input,#tel #dalam38 select{display:block;width:100%;font:inherit;margin:3px 0;border:1px solid #676b71;background:#0f1116}
#dalam38 label{flex:1 1 102px;font-size:16px;color:#ffce8a}
#dalam38 label:first-child{flex-basis:174px}
#tel #dalam38 small{color:#c8cdd6;font-size:15px;display:block;margin:5px 0}
#tel #dalam38 button{font:700 16px system-ui;min-height:44px;padding:8px 14px;border:1px solid #585e67}
#tel #dalam38 button:disabled{opacity:.57;cursor:default}
#tel #dalam38 b{color:#ffe5b6}
#tel #dalam38 .pil38{display:inline-block;border:1px solid #494d55;border-radius:6px;padding:6px 10px;margin:3px;color:#fff;font-size:16px}
#tel #dalam38 .ralat38{color:#ffc783}
@media(max-height:480px){#tel nav{gap:4px}#tel nav button{padding:7px;margin:0}#tel #dalam38 .kad38{padding:9px}#tel h3{font-size:18px;margin:0 0 5px}}
`
document.head.append(gaya)
const root=el('dalam38'),tel=el('tel'),msg=el('maklum')
let pusing=0,sibuk=false,tab='',lokasi=[],cap='',tarikh=0,memuat=false,semak=0
window.rnPulih38=()=>{if(tel.open&&tab==='awan38'){root.replaceChildren();tag(root,'b',nama(window.rnSimpanan));msg.textContent='Simpanan dipulihkan. Tutup telefon untuk sambung.';tel.scrollTop=0}}
window.rnStor38=async()=>{if(!tel.open){await el('telefon').onclick();if(tel.open)buka('klan38')}}
window.rnNiaga39=()=>{
 if(!sedia28||!pos38.kedai||!pos38.bebas||pos38.kunci||tel.open)return
 document.exitPointerLock?.();clearPad()
 window.pemainRN.SendMessage('Sentosa','Telefon','buka')
 tel.showModal();tel.dataset.lot='09';buka('pasar38')
}
// ID asal 0–178 kekal. ID 179–220 ialah enam kelengkapan bagi setiap gred 1–7.
function aktif49(n){
 return n<30?0:n<55?1:n<70?2:n<80?1:n<92?3:n<102?4:n<110?5:0
}
function bil49(b,i){
 if(i<12)return b.stok[i]
 if(i<167){
  const n=i-12
  return b.milik[n]&&!b.slot.includes(n)&&!b.senjata36?.[n]&&!b.terikat49?.[n]?1:0
 }
 if(i<173||i>=179){
  const n=i<173?i-167:(i-179)%6,g=i<173?0:1+Math.floor((i-179)/6)
  if(b.barang36?.length===12)return 0
  const pakai=n<3?b.gear32[n+2]:b.hias48[n-3]
  const bil=g===0?b.kain49[n]:(b.koleksi50?.[i-179]??0)
  return Math.max(0,bil-(pakai===155+n&&(b.gred50?.[n]??0)===g?1:0))
 }
 return i-173===aktif49(b.alat)?b.baki:b.simpanan38[i-173]
}
// Bekalan dalam stok baharu sudah termasuk pembelian. Kira tambahan lain sekali sahaja.
function ruang50(b,stok=b.stok,masuk=null){
 const g=b.barang36?.length!==12&&b.hias48[2]===160?(b.gred50?.[5]??0):0
 const saiz=[20,24,30,36,42,48,54,60][g]
 const had=Math.max([20,35,50,65,80,95,110,125][b.beg],saiz)
 const kg=Math.max([200,300,400,500,650,800,1000,1300][b.beg],10*saiz)+((b.bakat37&1)?40:0)
 const berat=stok.reduce((a,v,i)=>a+v*[5,4,1,1,12,15,2,8,8,1,6,5][i],0)
 let petak=stok.reduce((a,v)=>a+Math.ceil(v/10),0)
 for(let i=0;i<155;i++)if(b.milik[i]&&!b.slot.includes(i)&&!b.senjata36?.[i])petak++
 for(let i=167;i<=220;i++){
  if(i>=173&&i<179){
   const bil=bil49(b,i)+(masuk?.i===i?masuk.bil:0)
   petak+=Math.ceil(bil/[500,500,500,500,10,30][i-173])
  }else petak+=bil49(b,i)
 }
 if(masuk&&masuk.i>=12&&(masuk.i<173||masuk.i>=179))petak+=masuk.bil
 return {petak,had,berat,kg}
}


const label49=["Kancil Asal","Kancil Bara","Kancil Kabus","Kancil Ular","Kancil Senja","Kancil Taufan","Kancil Layar","Kancil Purnama","Kancil Kilat","Kancil Lang","Kancil Bayu","Kancil Ribut","Kancil Helang","Kancil Rimba","Kancil Diraja","Tiong Asal","Tiong Bara","Tiong Kabus","Tiong Ular","Tiong Senja","Tiong Taufan","Tiong Layar","Tiong Purnama","Tiong Kilat","Tiong Lang","Tiong Bayu","Tiong Ribut","Tiong Helang","Tiong Rimba","Tiong Diraja","Rajawali Asal","Rajawali Bara","Rajawali Kabus","Rajawali Ular","Rajawali Senja","Rajawali Taufan","Rajawali Layar","Rajawali Purnama","Rajawali Kilat","Rajawali Lang","Rajawali Bayu","Rajawali Ribut","Rajawali Helang","Rajawali Rimba","Rajawali Diraja","Rajawali Timur","Rajawali Merah","Rajawali Utara","Rajawali Malam","Rajawali Duri","Rajawali Ombak","Rajawali Rusa","Rajawali Badai","Rajawali Delta","Rajawali Wira","Belatuk Asal","Belatuk Bara","Belatuk Kabus","Belatuk Ular","Belatuk Senja","Belatuk Taufan","Belatuk Layar","Belatuk Purnama","Belatuk Kilat","Belatuk Lang","Belatuk Bayu","Belatuk Ribut","Belatuk Helang","Belatuk Rimba","Belatuk Diraja","Tenggiling Asal","Tenggiling Bara","Tenggiling Kabus","Tenggiling Ular","Tenggiling Senja","Tenggiling Taufan","Tenggiling Layar","Tenggiling Purnama","Tenggiling Kilat","Tenggiling Lang","Guruh Asal","Guruh Bara","Guruh Kabus","Guruh Ular","Guruh Senja","Guruh Taufan","Guruh Layar","Guruh Purnama","Guruh Kilat","Guruh Lang","Guruh Bayu","Guruh Ribut","Tempua Asal","Tempua Bara","Tempua Kabus","Tempua Ular","Tempua Senja","Tempua Taufan","Tempua Layar","Tempua Purnama","Tempua Kilat","Tempua Lang","Serunai Asal","Serunai Bara","Serunai Kabus","Serunai Ular","Serunai Senja","Serunai Taufan","Serunai Layar","Serunai Purnama","Meranti Asal","Meranti Bara","Meranti Kabus","Meranti Ular","Meranti Senja","Meranti Taufan","Meranti Layar","Meranti Purnama","Meranti Kilat","Meranti Lang","Badik Asal","Badik Bara","Badik Kabus","Badik Ular","Badik Senja","Badik Taufan","Badik Layar","Badik Purnama","Badik Kilat","Badik Lang","Pendekar Asal","Pendekar Bara","Pendekar Kabus","Pendekar Ular","Pendekar Senja","Pendekar Taufan","Pendekar Layar","Pendekar Purnama","Pendekar Kilat","Pendekar Lang","Baton","Tukul","Cota","Penyodok","Buluh","Tombak","Cangkul","Kayu hoki","Tongkat","Gada","Sepana","Linggis","Rantai","Galah","Dayung","Jaket","Kargo","But","Topi","Respirator","Beg galas","9 mm","5.56 mm","7.62 mm","Tolok 12","Bom lontar","Anak panah"];
const tahap50=['Biasa','Padu','Gangsa','Perak','Emas','Rare','Legenda','Platinum']
function nama49(i){
 if(i>=179)return label49[155+(i-179)%6]+' · '+tahap50[1+Math.floor((i-179)/6)]
 return i<12?jenis[i]:label49[i-12]+(i>=167&&i<173?' · Biasa':'')
}
// Jika jawapan terputus, jangan benarkan barang yang sama digunakan sebelum menyemak lejar.
// Hanya simpan nombor versi dan transaksi, tanpa menyimpan kata laluan atau inventori.
let tertunda49=null,penghadang49=null
const kunciTertunda49=()=>'sentosa.resit49.'+profil31
function halang49(){
 if(!window.HTMLDialogElement||!tel.matches('dialog')||penghadang49)return
 const d=document.createElement('dialog');penghadang49=d
 d.style.cssText='max-width:min(400px,85vw);padding:24px;background:#122027;color:#fff;border:1px solid #c69046;border-radius:12px;font:600 18px system-ui'
 d.addEventListener('cancel',e=>e.preventDefault())
 const p=document.createElement('p');p.textContent='Menyemak resit dengan pedagang. Barang dan Kupang akan diselaraskan dahulu.';d.append(p)
 const b=document.createElement('button');b.textContent='Semak semula';b.onclick=()=>{tarikh=0;daerah()};d.append(b)
 document.body.append(d);d.showModal()
}
function bacaTertunda49(){
 if(tertunda49!==null||!profil31)return
 try{tertunda49=JSON.parse(localStorage.getItem(kunciTertunda49()))||false}catch{tertunda49=false}
 if(tertunda49)halang49()
}
function mulaTertunda49(isi){
 if(!tel.matches('dialog'))return
 bacaTertunda49()
 if(tertunda49)throw Error('Tunggu pengesahan jualan sebelumnya.')
 const t={versi:isi.asal,niaga:isi.beg.niaga39}
 localStorage.setItem(kunciTertunda49(),JSON.stringify(t))
 tertunda49=t;semak++;halang49()
}
function tamatTertunda49(){
 if(!tertunda49)return
 localStorage.removeItem(kunciTertunda49())
 tertunda49=false
 if(penghadang49){penghadang49.close();penghadang49.remove();penghadang49=null}
}
function cocok49(d){
 if(d.versi<=tertunda49.versi&&d.resit.niaga39<=tertunda49.niaga){
  // Apabila jawapan hilang, semak semula dalam urutan yang dilindungi oleh ETag.
  if(!tertunda49.semak){
   tertunda49.semak=true
   panggil47('/api/pasar38',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({aksi:'semak49',asal:d.versi}),signal:hadMasa51(15000)})
    .then(async a=>{if(a.ok)selaras39(await a.json())}).catch(()=>{}).finally(()=>{if(tertunda49)tertunda49.semak=false;tarikh=0})
  }
  return false
 }
 tamatTertunda49();return true
}

function beg39(){
 if(!sedia28||!window.rnSimpanan)return null
 const r=JSON.parse(window.rnSimpanan)
 const {stok,tunai,beg,bakat37,niaga39,kredit39,beza39,beza49,slot,gear32,hias48,kain49,alat,baki,haus37,mod37,simpanan38,senjata,laras}=r
 if(!kain49||kain49.length!==6||!r.milik||r.milik.length!==155)return null
 const terikat49=Array(155).fill(false)
 for(const n of r.terikat49||[])terikat49[n]=true
 const milik=r.milik.map((v,n)=>v||([0,110,120].includes(n)&&!r.lepas49?.[n]&&!r.senjata36?.[n]))
 return {stok,tunai,beg,bakat37,niaga39:niaga39||0,kredit39:kredit39||0,beza39:beza39?.length===12?beza39:Array(12).fill(0),beza49:beza49?.length===167?beza49:Array(167).fill(0),
  slot,gear32,hias48,kain49,alat,baki,haus37,mod37,simpanan38,senjata,laras,terikat49,milik,
  koleksi50:r.koleksi50?.length===42?r.koleksi50:Array(42).fill(0),
  gred50:r.gred50?.length===6?r.gred50:Array(6).fill(0),
  beza50:r.beza50?.length===42?r.beza50:Array(42).fill(0),
  barang36:r.barang36||[],senjata36:r.senjata36||[]}
}
function selaras39(d){
 const asal=beg39(),r=d.resit
 if(!asal||!r||r.beza49?.length!==167||!Array.isArray(r.terikat49))return false
 if(r.niaga39>asal.niaga39)window.pemainRN.SendMessage('Sentosa','Selaras39',JSON.stringify(r))
 const b=beg39()
 if(!b||b.niaga39!==r.niaga39||b.kredit39!==r.kredit39||b.beza39.some((v,i)=>v!==r.beza39[i])||
  b.beza49.some((v,i)=>v!==r.beza49[i])||b.beza50.some((v,i)=>v!==(r.beza50?.[i]??0))||
  b.terikat49.some((v,i)=>v!==r.terikat49.includes(i)))return false
 if(tertunda49&&!cocok49(d))return false;d.stok=b.stok;d.kupang=b.tunai;d.beg49=b;return true
}


function petakan(d){
 const sen=d.klan?[{...d.klan,sendiri:true},...d.sasaran]:d.sasaran
 lokasi=sen.map(({x,z,id,sendiri})=>({id,x,z,sendiri:!!sendiri}))
 tarikh=Date.now();semak++;paparLokasi()
}
function paparLokasi(){
 if(!window.pemainRN||!sedia28||!pos38.bebas){cap='';return}
 const dekat=lokasi.map(c=>[c,(c.x-pos38.x)**2+(c.z-pos38.z)**2]).filter(p=>p[1]<165*165).sort((a,b)=>a[1]-b[1]).slice(0,12).map(p=>p[0])
 const s=JSON.stringify({lokasi:dekat})
 if(cap!==s||Date.now()-masaCap>5000){window.pemainRN.SendMessage('Sentosa','StorKlan38',s);cap=s;masaCap=Date.now()}
}
let masaCap=0
async function daerah(){
 if(document.hidden)return
 if(sedia28&&tertunda49===null)bacaTertunda49();
 paparLokasi()
 if(memuat||sibuk||Date.now()-tarikh<20000||!sedia28||location.protocol==='file:')return
 memuat=true;tarikh=Date.now()
 const tanda=semak
 try{
  const a=await panggil47('/api/pasar38',{cache:'no-store',signal:hadMasa51(12000)})
  if(a.ok){const d=await a.json();if(tanda===semak&&!sibuk){selaras39(d);petakan(d)}}
 }catch{}finally{memuat=false}
}
setInterval(daerah,1750)
function tag(p,k,t,cl){const e=document.createElement(k);if(t!==undefined)e.textContent=t;if(cl)e.className=cl;p.append(e);return e}
const bar=p=>tag(p,'div','','bar38'),info=(p,t)=>tag(p,'small',t)
function kad(t){let c=tag(root,'div','','kad38');tag(c,'h4',t);return c}
function btn(p,t,f,ya=true,utama=false){const b=tag(p,'button',t,utama?'pilih38':'');b.type='button';b.disabled=!ya;b.onclick=()=>{if(!sibuk)f()};return b}
function medan(p,t,jenis='text',v='',maks=99){
 const lbl=tag(p,'label',t),e=tag(lbl,jenis==='select'?'select':'input')
 if(jenis!=='select'){e.type=jenis;e.value=v;e.autocomplete='off';if(jenis==='number'){e.min='1';e.max=String(maks);e.inputMode='numeric'}else e.maxLength=maks}
 return e
}
function paparkan(p,s){
 let n=0
 s.forEach((v,i)=>{if(v>0){tag(p,'span',jenis[i]+' × '+v,'pil38');n++}})
 if(!n)info(p,'Stok kosong.')
}
function barang(r,s){const sel=medan(r,'Barang','select');s.forEach((v,i)=>{if(v>0)tag(sel,'option',jenis[i]+' × '+v).value=String(i)});return sel}
function sahkan(teks,fn){
 root.querySelector('[role=alert]')?.remove();const x=tag(root,'div','','kad38');x.setAttribute('role','alert');tag(x,'h4','Sahkan pilihan');tag(x,'p',teks);const b=bar(x)
 btn(b,'Kembali',()=>x.remove());btn(b,'Sahkan',()=>{x.remove();fn()},true,true)
 root.prepend(x);tel.scrollTop=0
}
function nama(data){try{let d=JSON.parse(data);return d.nama+' · '+d.bab+' daripada 12 misi'}catch{return 'Tiada simpanan'}}
const masa=n=>new Date(n).toLocaleString('ms-MY',{dateStyle:'medium',timeStyle:'short'})
function awan(d){
 const c=kad('Simpanan peribadi'),data=window.rnSimpanan
 if(window.tanahTunggu52){info(c,'Tunggu resit bungkusan sebelum menyimpan atau memulihkan.');return}
 if(window.tanahMasa52>0&&d.masa<window.tanahMasa52)info(c,'Salinan lama tidak boleh dipulihkan selepas urusan bungkusan. Simpan salinan baharu dahulu.')
 tag(c,'b','Pada peranti');info(c,nama(data))
 tag(c,'b',d.versi?'Di awan · Versi '+d.versi:'Di awan');info(c,d.versi?nama(d.data)+' · '+masa(d.masa):'Belum ada salinan.')
 info(c,'Sesi tetamu terikat pada pelayar ini. Pakaian dan kelengkapan turut disimpan bersama beg.')
 const r=bar(c)
 btn(r,'Simpan ke awan',()=>sahkan('Simpan '+nama(data)+(d.versi?' untuk menggantikan '+nama(d.data):' untuk tetamu ini')+'?',()=>buka(tab,{asal:d.versi,data})),!!data,true)
 btn(r,'Pulihkan',()=>sahkan('Gantikan simpanan peranti ini dengan '+nama(d.data)+'? Salinan lama disandarkan pada peranti.',()=>{msg.textContent='Jika pemulihan gagal, kembali ke menu utama.';window.pemainRN.SendMessage('Sentosa','PulihAwan',padanAwan48(d))}),!!d.versi&&(!window.tanahMasa52||d.masa>=window.tanahMasa52)&&(!data||(JSON.parse(d.data).niaga39||0)>=(JSON.parse(data).niaga39||0)))
 if(sedia28)info(c,'Salinan yang lebih lama daripada urus niaga terakhir tidak boleh menggantikan beg semasa.')
}
function niaga(d){
 const dekat=()=>sedia28&&pos38.kedai&&!pos38.kunci
 if(!dekat()||!d.beg49){info(root,'Kunjungi Pedagang Misteri di Jalan Meranti untuk berdagang.');return}
 const beg=d.beg49,duit=n=>n.toLocaleString('ms-MY')+' Kupang'
 const senjata=i=>i>=12&&i<=166
 const kelas=i=>i>=179?kelas(167+(i-179)%6):i<12?'Bekalan':i<167?'Senjata':i<170?'Pakaian':i<172?'Aksesori':i===172?'Beg':'Peluru'
 const stok=[]
 for(let i=0;i<=220;i++){
  const bil=bil49(beg,i)
  if(bil>0)stok.push({i,bil,haus:beg.haus37?.[i-12],mod:beg.mod37?.[i-12]})
 }
 const jualan=d.jualan.filter(j=>j.saya),pasar=d.jualan.filter(j=>!j.saya)
 const senarai=[stok,pasar,jualan],pilihan=['Jual','Beli','Jualan saya']
 const muka=tag(root,'div','','pasar49')
 tag(muka,'style',`
 #tel .pasar49{clear:both;--jingga:#ffac42;--tepi:#383d47;font-variant-numeric:tabular-nums}
 #tel .pasar49 .baki49{display:flex;align-items:center;justify-content:space-between;gap:4px 12px;flex-wrap:wrap;margin:8px 0}
 #tel #dalam38 .pasar49 .baki49 b{color:var(--jingga);font-size:1.13em}
 #tel .pasar49 .mod49{display:grid;grid-template-columns:1fr 1fr 1.55fr;gap:5px}
 #tel #dalam38 .pasar49 button{margin:0;padding:8px 11px;line-height:1.18;min-width:0}
 #tel #dalam38 .pasar49 .mod49 button{padding-inline:4px}
 #tel #dalam38 .pasar49 button[aria-pressed=true]{color:#151310;background:var(--jingga);border-color:var(--jingga)}
 #tel #dalam38 .pasar49 button[aria-pressed=false]{background:#24282f!important;color:#f4f5f7!important}
 #tel .pasar49 .tapis49,#tel .pasar49 .harga49{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:7px;margin-top:7px}
 #tel #dalam38 .pasar49 :is(input,select,label){min-width:0;min-height:44px;margin:0}
 #tel #dalam38 .pasar49 input::placeholder{color:#bdc3ce}
 #tel .pasar49 .item49{background:#1c1f25;border:1px solid var(--tepi);border-radius:9px;margin:7px 0;padding:12px}
 #tel .pasar49 .item49:focus-within{border-color:var(--jingga)}
 #tel .pasar49 .baris49{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap}
 #tel .pasar49 .butir49{flex:2 1 140px;min-width:0;overflow-wrap:anywhere}
 #tel .pasar49 .baris49>button{flex:0 1 auto}
 #tel .pasar49 .butir49>strong{display:block;color:white;line-height:1.2}
 #tel #dalam38 .pasar49 .butir49 small{margin:3px 0 0;color:#ccd0d9}
 #tel #dalam38 .pasar49 .butir49 .jenis49{color:#ffbe73;margin:0 0 4px;font-size:14px}
 #tel .pasar49 .harga49{grid-template-columns:minmax(0,1fr) minmax(0,1.65fr);margin-top:10px;border-top:1px solid var(--tepi);padding-top:8px}
 #tel .pasar49 .harga49 label:last-child{grid-column-end:-1}
 #tel .pasar49 .harga49 label:only-child{grid-column:1/-1}
 #tel .pasar49 .harga49+.bar38{margin-top:10px}
 #tel #dalam38 .pasar49 :focus-visible{outline:2px solid #ffd5a2;outline-offset:2px}
 #tel .pasar49 .kaki49{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-top:12px}
 @media(max-width:440px){#tel[data-lot="09"]{padding-inline:10px}#tel .pasar49 .item49{padding:9px}#tel #dalam38 .pasar49 .tapis49 select{padding-inline:5px}}
 @media(max-height:480px){#tel .pasar49 .baki49{margin:4px 0}#tel .pasar49 .item49{padding:8px 10px}}
 `)
 const baki=tag(muka,'div','','baki49')
 const kini=ruang50(beg)
 tag(baki,'b',duit(d.kupang));tag(baki,'span','Beg '+kini.petak+' / '+kini.had+' petak · '+(kini.berat/10).toFixed(1)+' / '+(kini.kg/10)+' kg');tag(baki,'span',jualan.length+' / 12 tawaran aktif')
 if(kini.petak>kini.had||kini.berat>kini.kg)info(muka,'Beg terlebih muatan. Barang kekal selamat. Jual sebahagian atau pakai beg lebih besar sebelum membeli.')
 const mod=tag(muka,'div','','mod49'),tapis=tag(muka,'div','','tapis49')
 const cari=tag(tapis,'input'),kategori=tag(tapis,'select')
 cari.type='search';cari.autocomplete='off';cari.placeholder='Cari barang';cari.maxLength=60
 cari.setAttribute('aria-label','Cari barang');kategori.setAttribute('aria-label','Tapis mengikut kategori')
 for(const t of ['Semua','Bekalan','Senjata','Pakaian','Aksesori','Beg','Peluru'])tag(kategori,'option',t).value=t
 const ringkas=tag(muka,'small'),isi=tag(muka,'div'),had=8
 ringkas.setAttribute('aria-live','polite')
 let tab49=pasar.length?1:0,hal=0,pilih=-1
 const tukar=pilihan.map((t,i)=>btn(mod,t,()=>{
  tab49=i;cari.value='';kategori.value='Semua';mula()
 }))
 function mula(){hal=0;pilih=-1;papar()}
 cari.oninput=kategori.onchange=mula
 function buangSah(){root.querySelector('[role=alert]')?.remove()}
 function semak(teks,aksi,data){
  if(!dekat()){msg.textContent='Kembali ke kaunter untuk berdagang.';tel.scrollTop=0;return}
  sahkan(teks,()=>{if(dekat())ubah(d,aksi,data);else{msg.textContent='Kembali ke kaunter untuk berdagang.';tel.scrollTop=0}})
 }
 function butiran(j){
  if(j.i>=167&&j.i<173||j.i>=179){
   const n=j.i<173?j.i-167:(j.i-179)%6,g=j.i<173?0:1+Math.floor((j.i-179)/6)
   if(n<4)return 'Perlindungan +'+((n===0?2:1)+Math.floor(g/[3,4,6,3][n]))
   if(n===4)return 'Mengurangkan jangkitan gigitan sebanyak '+(20+8*g)+'%'
   const saiz=[20,24,30,36,42,48,54,60][g]
   return saiz+' petak · '+saiz+' kg sebelum kemahiran dan naik taraf'
  }
  if(!senjata(j.i))return ''
  const n=j.i-12,h=n<15?300:n<30?480:n<70?300:n<80?480:n<92?300:n<102?0:n<110?125:150
  const ciri=[]
  if(h&&Number.isInteger(j.haus))ciri.push('Keadaan '+Math.max(0,Math.min(100,Math.ceil(100*(h-j.haus)/h)))+'%')
  const alat=['Pejera optik','Peredam bunyi','Kelopak besar'].filter((_,i)=>(j.mod&(9<<i))!==0)
  if(alat.length)ciri.push(alat.join(', '))
  return ciri.join(' · ')
 }
 function jual(k,j){
  const hadBil=senjata(j.i)?1:Math.min(99,j.bil)
  const ruang=tag(k,'div','','harga49')
  const bil=hadBil>1?medan(ruang,'Bilangan','number',1,hadBil):null
  const harga=medan(ruang,'Jumlah Kupang','number','',100000)
  harga.placeholder='1 – 100 000';harga.required=true
  if(bil)bil.required=true
  const catat=tag(k,'small')
  catat.setAttribute('aria-live','polite')
  function ubahHarga(){
   buangSah()
   const n=bil?+bil.value:1,h=+harga.value
   const ok=Number.isInteger(n)&&n>=1&&n<=hadBil&&Number.isInteger(h)&&h>=1&&h<=100000
   catat.textContent=ok?nama49(j.i)+' × '+n+' · '+duit(h)+' untuk semua':bil&&!bil.checkValidity()?'Pilih 1 hingga '+hadBil+' unit.':'Tetapkan jumlah harga untuk satu tawaran.'
   return ok?{i:j.i,bil:n,harga:h}:null
  }
  harga.oninput=ubahHarga;if(bil)bil.oninput=ubahHarga
  ubahHarga()
  const tindakan=bar(k)
  btn(tindakan,'Kembali',()=>{pilih=-1;papar()})
  btn(tindakan,'Senaraikan barang',()=>{
   const v=ubahHarga()
   if(!v){if(bil&&!bil.reportValidity())return;harga.reportValidity();return}
   semak('Senaraikan '+nama49(j.i)+' × '+v.bil+' pada harga '+duit(v.harga)+'? Barang akan dikeluarkan daripada beg sehingga terjual atau dibatalkan.','jual',v)
  },true,true)
 }
 function kadBarang(j){
  const k=tag(isi,'div','','item49'),r=tag(k,'div','','baris49'),b=tag(r,'div','','butir49')
  const tajuk=nama49(j.i),ciri=butiran(j)
  tag(b,'small',kelas(j.i)+(tab49===0?' · Dalam beg × '+j.bil:''),'jenis49')
  tag(b,'strong',tajuk+(tab49===0?'':' × '+j.bil))
  if(ciri)info(b,ciri)
  if(tab49===0){
   if(pilih===j.i)jual(k,j)
   else if(jualan.length<12)btn(r,'Pilih',()=>{pilih=j.i;papar()},true,true).setAttribute('aria-label','Jual '+tajuk)
   return
  }
  const sendiri=tab49===2
  const milik=senjata(j.i)&&(beg.milik?.[j.i-12]||beg.terikat49?.[j.i-12])
  const stokSelepas=beg.stok.slice()
  if(j.i<12)stokSelepas[j.i]+=j.bil
  const selepas=ruang50(beg,stokSelepas,j)
  const sebab=sendiri?'':milik?'Sudah dimiliki atau sedang dijual':d.kupang<j.harga?'Kupang tidak mencukupi':
    selepas.petak>selepas.had?'Beg memerlukan '+(selepas.petak-selepas.had)+' petak lagi.':
    selepas.berat>selepas.kg?'Had berat beg akan dilepasi.':''
  tag(r,'b',duit(j.harga))
  const teks=tajuk+' × '+j.bil+' pada harga '+duit(j.harga)
  btn(r,sendiri?'Batalkan':'Beli',()=>semak(sendiri?'Batalkan jualan '+teks+' dan pulangkan barang ke beg?':'Beli '+teks+'?',sendiri?'batal':'beli',{id:j.id}),!sebab,!sendiri)
    .setAttribute('aria-label',(sendiri?'Batalkan jualan ':'Beli ')+teks)
  if(sebab)info(k,sebab)
 }
 function papar(){
  buangSah();isi.replaceChildren()
  tukar.forEach((e,i)=>e.setAttribute('aria-pressed',String(tab49===i)))
  const q=cari.value.trim().toLowerCase()
  const semua=senarai[tab49].filter(j=>(kategori.value==='Semua'||kelas(j.i)===kategori.value)&&(!q||(nama49(j.i)+' '+kelas(j.i)).toLowerCase().includes(q)))
  const nasihat=tab49===0?jualan.length>=12?'Had 12 tawaran dicapai. Batalkan satu di Jualan saya.':'Simpan ke beg dahulu untuk menjual kelengkapan yang dipakai.':tab49===1?'Harga dipaparkan untuk keseluruhan tawaran.':'Hasil jualan masuk ke baki Kupang anda walaupun di luar talian.'
  ringkas.textContent=semua.length+(tab49===0?' jenis barang':' tawaran')+' · '+nasihat
  if(!semua.length){
   const kosong=tag(isi,'div','','item49')
   if(senarai[tab49].length){
    info(kosong,'Tiada barang yang sepadan.')
    btn(kosong,'Kosongkan tapisan',()=>{cari.value='';kategori.value='Semua';mula()})
   }else info(kosong,['Belum ada barang yang boleh dijual dalam beg.','Pemain lain belum menyenaraikan barang.','Anda belum menyenaraikan barang.'][tab49])
   return
  }
  semua.slice(hal*had,(hal+1)*had).forEach(kadBarang)
  if(semua.length>had){
   const kaki=tag(isi,'div','','kaki49')
   function pindah(n){hal+=n;pilih=-1;papar();tel.scrollTop=0}
   btn(kaki,'Sebelum',()=>pindah(-1),hal>0)
   tag(kaki,'span',(hal+1)+' / '+Math.ceil(semua.length/had))
   btn(kaki,'Seterusnya',()=>pindah(1),(hal+1)*had<semua.length)
  }
 }
 kategori.value='Semua';papar()
}

function klan(d){
 const p=pos38,luar=sedia28&&p.bebas&&!p.kunci&&p.x<=4010&&(Math.abs(p.x)>150||Math.abs(p.z)>150)&&(Math.abs(p.x)>75||Math.abs(p.z-500)>75)
 const jar=k=>Math.hypot(p.x-k.x,p.z-k.z)
 const jejak=(r,k)=>{tag(r,'span',k.nama+'  ·  '+(p.bebas?Math.ceil(jar(k))+' m':'X '+Math.round(k.x)+' / Z '+Math.round(k.z)))
 btn(r,'Tanda peta',()=>{window.pemainRN.SendMessage('Sentosa','Jejak38',Math.round(k.x)+','+Math.round(k.z));tel.close()},p.bebas&&sedia28)}
 if(!d.klan){
  const c=kad('Sertai klan'),r=bar(c),kod=medan(r,'Kod jemputan','text','',12)
  btn(r,'Sertai',()=>sahkan('Sertai klan dengan kod ini? Keahlian kekal untuk versi ini.',()=>ubah(d,'sertai',{kod:kod.value})),sedia28,true)
  const a=kad('Tubuhkan klan'),b=bar(a),nama=medan(b,'Nama klan','text','',24)
  btn(b,'Dirikan kem di sini',()=>sahkan('Tapak dan keahlian kekal untuk versi ini. Klan lain boleh mencari dan menyerbu stor di sini. Teruskan?',()=>ubah(d,'cipta',{nama:nama.value})),luar&&p.lapang,true)
  info(a,'Pilih tanah rata di luar zon selamat. Jauhi bangunan dan jarakkan kem sekurang-kurangnya 30 m. Dekati stor untuk membuka peti dengan E atau Guna.')
  return
 }
 const k=d.klan,c=kad('Kem anda  /  '+k.ahli+' ahli')
 jejak(bar(c),k);tag(c,'b','Kod jemputan  ·  '+k.kod)
 info(c,k.lindung>Date.now()?'Dilindungi sehingga '+masa(k.lindung):'Stok terdedah kepada serbuan terhad mengikut tetapan GM.')
 paparkan(c,k.stok)
 info(c,'Ahli dalam jarak 8 m boleh menyimpan atau mengambil barang. Barang dipindahkan terus dari atau ke beg.')
 for(const [s,aksi,t] of [[d.stok,'simpan','Simpan di kem'],[k.stok,'ambil','Ambil dari kem']]){
  if(!s.some(v=>v>0))continue
  const r=bar(c),i=barang(r,s),bil=medan(r,'Bilangan','number',1)
  btn(r,t,()=>ubah(d,aksi,{i:+i.value,bil:+bil.value}),luar&&jar(k)<=8)
 }
 const a=kad('Kem klan lain')
 info(a,'Dalam jarak 8 m, anda boleh merampas sebahagian stok untuk kem sendiri. Selepas serbuan, kem lawan dilindungi sementara.')
 if(!d.sasaran.length)info(a,'Tiada kem lain dikesan.')
 for(const m of d.sasaran.sort((u,v)=>jar(u)-jar(v))){const r=bar(a);jejak(r,m)
 if(m.lindung>Date.now())info(r,'Dilindungi hingga '+masa(m.lindung));else btn(r,'Serbu',()=>sahkan('Serbu stor '+m.nama+'?',()=>ubah(d,'serbu',{id:m.id})),luar&&jar(m)<=8)}
}
function ubah(d,aksi,v={}){if(pos38.kunci||!sedia28)return buka(tab)
 window.pemainRN.SendMessage('Sentosa','Telefon','buka')
 return buka(tab,{asal:d.versi,aksi,pos:{...pos38},beg:beg39(),...v})}
async function buka(t,isi,nota=''){
 if(sibuk||t==='pasar38'&&(!sedia28||pos38.kunci||!pos38.kedai))return
 sibuk=true;tab=t;const k=++pusing;const tujuan=t
 window.rnHal38(t);root.replaceChildren();msg.textContent='Menyemak rekod…'
 const laluan=t==='awan38'?'/api/awan38':'/api/pasar38'
 try{
  if(t==='pasar38'&&isi)mulaTertunda49(isi);
  const salin=t==='awan38'&&isi?asing48(isi.data):null;
  if(salin)isi={...isi,data:salin.data};
  const a=await panggil47(laluan,isi?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(isi),signal:hadMasa51(15000)}:{cache:'no-store',signal:hadMasa51(15000)})
  const d=await a.json()
  const disimpan48=a.ok&&!!salin;
  const sama=a.ok&&(t==='awan38'||selaras39(d))
  if(t==='pasar38'&&isi&&a.status>=400&&a.status<500)tamatTertunda49();
  if(k!==pusing||!tel.open||root.hidden||tujuan!==tab)return
  if(!a.ok)throw Error(d.ralat||'Sesi tetamu tidak dapat disahkan.')
  if(!sama)throw Error(sedia28?'Beg belum sepadan dengan resit. Muat semula di zon selamat.':'Masuk dunia dahulu.')
  if(t==='awan38'&&isi){sibuk=false;return buka(t,null,disimpan48?'Salinan awan berjaya disimpan.':'Salinan awan disimpan. Semak semula aksesori selepas pemulihan.')}
  msg.textContent=nota||d.mesej||''
  const r=bar(root);tag(r,'b',t==='pasar38'?'PEDAGANG MISTERI':t==='klan38'?'KLAN & SERBUAN':'AWAN');btn(r,'Muat semula',()=>buka(t))
  if(t==='awan38')awan(d);else {petakan(d);if(t==='pasar38')niaga(d);else klan(d)}
 }catch(e){if(k!==pusing||root.hidden)return;msg.textContent=/^[A-Za-z]+Error$/.test(e.name)?'Semak sambungan dan muat semula sebelum mencuba lagi.':e.message;btn(root,'Muat semula',()=>buka(t))}
 finally{if(k===pusing)sibuk=false}
}
tel.addEventListener('close',()=>{delete tel.dataset.lot;pusing++;sibuk=false;tarikh=0;root.replaceChildren()})
for(const t of ['awan38','pasar38','klan38'])el(t).onclick=()=>buka(t)
})();
