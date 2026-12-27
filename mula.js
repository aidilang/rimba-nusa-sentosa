'use strict';
const pilihRN=el('pilih'),talian=el('talian');
const duniaRN=Dunia((status,id)=>{talian.hidden=false;talian.textContent='P'+id+'  /  '+status},(k,v)=>audioRN.send(k,v));
const bacaRN=rn.input,kirimRN=rn.event;
rn.input=k=>k>=1000?duniaRN.input(k):bacaRN(k);
let siap39;const mula39=new Promise(ok=>{siap39=ok});const pos38={kunci:true};let sedia28=false;rn.event=(k,v)=>{if(k===0&&siap39){siap39();siap39=null}if(k===0&&!v&&playing&&el('tel').open){pos38.kunci=true;queueMicrotask(()=>{if(el('tel').open)el('tel').close()})}if(k===393){queueMicrotask(()=>window.rnNiaga39?.());return}if(k===383){queueMicrotask(()=>window.rnStor38?.());return}if(k===380){pos38.x=v;return}if(k===381){pos38.z=v;return}if(k===382){Object.assign(pos38,{lapang:!!(v&16),bebas:!!(v&1),kedai:!!(v&2),kunci:!!(v&4),kem:!!(v&8)});return}if(k===0&&v===1&&!sedia28&&window.pemainRN){sedia28=true;document.body.classList.add("dalam31");el('buka24').hidden=true;queueMicrotask(()=>window.rnDuniaGM?.())}return k===88?queueMicrotask(()=>window.rnPulih38?.()):k>=1000?duniaRN.event(k,v):kirimRN(k,v)};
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
 const headers=new Headers(opts.headers);headers.set('x-rn47',tetamu47);headers.set('apikey',rnHos47.awam);
 return fetch(rnHos47.api+'/functions/v1/sentosa-rimba481/'+path.slice(5),{...opts,headers,redirect:'error',credentials:'omit'})
}
// Medan aksesori wujud pada peranti. Pelayan sedia ada mengesahkan rekod v47.
function asing48(data){
 const r=JSON.parse(data);
 if(!Object.hasOwn(r,'migrasi48')&&!Object.hasOwn(r,'hias48'))return {data};
 const h=r.hias48;
 if(h!=null&&(!Array.isArray(h)||![0,3].includes(h.length)||!h.every((v,i)=>v===-1||v===158+i)))throw Error('Semak pilihan aksesori sebelum menyimpan.');
 const rupa={hias48:h||[],migrasi48:r.migrasi48===true};
 delete r.hias48;delete r.migrasi48;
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
 if(!d.versi||!d.data)return d.data;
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
const sumber=window.failRN||{dataUrl:'Dunia.data.unityweb?v=48.1',frameworkUrl:'Dunia.framework.js.unityweb?v=48.1',codeUrl:'Dunia.wasm.unityweb?v=48.1'};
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
 const a=await panggil47('/api/awan38',{cache:'no-store',signal:AbortSignal.timeout(9000)})
 if(!a.ok)throw Error('Gagal membaca simpanan')
 const d=await a.json()
 if(d.versi)salinan39=padanAwan48(d)
 }catch(e){
 if(!tempatan31){el('beritaGM').textContent='Awan tidak dapat dicapai. Simpanan peranti digunakan.';}
 }
}
u.SendMessage('Sentosa','Masuk39',salinan39)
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
 el('tel').querySelector('h3').textContent=tabTel==='gm'&&adaGM?'Panel GM':tabTel==='pasar38'?'Lot 09   /   Jalan Meranti':'RimbaChat';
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
;(()=>{const buku=[["Dunia yang kekal","Tekan P untuk tukar perspektif dan U untuk membina kem dengan 3 kayu dan 1 besi di tanah lapang. Buka Ikhtiar dengan Y atau butang di atas. Pilih Masuk kempen di pos untuk mengikuti kisah Suri. Simpanan peranti dikemas kini di kota dan dunia terbuka. Gunakan Telefon → Awan untuk membuat salinan sendiri.","Kedua-dua dunia menggunakan profil berasingan. Kem peribadi dan stor klan diurus berasingan."],["Hari pertama di Dusun Tualang","Pilih jantina, muka, rambut, saiz, misai atau janggut, cermin mata, pakaian dan kerjaya. Pemain lama terus menyambung watak.","Cari khemah berbendera merah. Kalahkan semua 2 hingga 7 penyamun bersenjata, kemudian dekati peti dan tekan E atau Guna. Setiap pemain boleh mengambil barang sekali. Peti dunia terbuka kekal selama 100 saat."],["Tutorial dan buku panduan","Pilih Panduan atau Panduan 24 bab di menu utama. Mulakan kempen di Gerbang Utara dan cari peti jingga.","Selepas mencipta watak, ikuti latihan di Dusun Tualang atau langkau untuk terus ke dunia terbuka."],["Peta 13 × 13 km","Tekan M untuk peta dan arah perjalanan. Teroka sendiri atau ikuti SOS harian. Untuk membantu mangsa, bawa balutan ke kereta di utara pos bertanda. Kawasan sekitar dimuatkan semasa anda bergerak. Peti udara ditanda ungu.","Dekati pintu untuk membukanya. Tekan E atau Guna untuk panggil lif. Tunggu, tekan lagi untuk masuk dan sekali lagi untuk panel. Pilih tingkat, tunggu lif tiba dan tekan E untuk keluar. Di tangga pos tekan E kemudian tahan W atau Guna."],["Kota Sentosa dan cahaya Sentinel","Di Jalan Meranti, masuk melalui ruang tengah kedai dan tekan E di rak. Pilih satu barang, satu timbunan atau Ambil semua. Baki kekal pada rak watak anda hingga jam 5 pagi dalam permainan. Cari ubat di hospital, komponen di bengkel dan peluru di pos pertahanan.","Gangguan bekalan Sentinel oleh GM belum tersedia."],["Orang asing, rakan dan Klan","Buka Telefon → Klan di darat di luar zon selamat. Daftarkan tapak atau masukkan kod jemputan. Dekati tanda kem dalam jarak 8 m untuk mengurus stok.","Pangkat, pakatan dan pengurusan ahli terperinci belum tersedia."],["Suara, telefon dan bantuan","Gunakan Telefon → Daerah untuk mesej atau lokasi SOS. Kongsi kod jemputan klan hanya dengan rakan yang dipercayai.","Tiada sembang suara langsung mengikut jarak."],["Beg dan slot","Tekan Tab atau sentuh Beg. Seret item ke slot sepadan atau pilih Pakai. Pilih Simpan ke beg untuk menanggalkan. Buka Pilih Watak untuk menukar rupa.","Tekan 1, 2 atau 3 untuk memilih senjata. Naik taraf beg di Jahitan Salmah."],["Apa yang dibawa ke luar kota","Beli di kedai senjata dalam zon selamat selepas cukup Kupang dan tewaskan zombi. Gunakan slot 1–3 dan tekan R untuk isi peluru. Ada lapan tahap. Legenda dan Platinum hanya berpeluang diperoleh melalui kem, bos dan peti udara.","155 senjata dalam 12 kategori menggunakan enam kumpulan peluru. Gunakan Meja kerja di kedai senjata untuk membaiki senjata dengan besi. Senjata yang serasi boleh dipasang pejera optik, peredam bunyi dan kelopak besar. Keadaan 25% atau kurang melambatkan serangan."],["Jangkitan, kematian dan hidup semula","Di luar zon selamat, PvP aktif jika dibenarkan GM. Apabila mati, bekalan, senjata milik pemain, peluru, perisai dan tunai masuk ke beg jingga jika tetapan jatuh aktif. Tekan E atau Guna dekat beg. Kematian seterusnya mengumpulkan barang di lokasi terbaru.","Tiada zombi menyerupai pemain atau rampasan oleh pemain lain."],["Kesihatan dan kecemasan","Tab untuk minum, makan dan guna penawar. Q untuk balut luka. Pilih Ikhtiar dan Bekalan untuk menghasilkan pembalut, makanan, alat ganti dan penawar menggunakan bahan yang dibawa.","Rawatan setiap anggota dan bantuan ambulans belum tersedia."],["Ancaman di luar tembok","Pelari pantas tetapi rapuh. Perayau biasa berkeliaran bersama Pemburu, Perisai dan Gergasi. Zombi menjejak langkah, enjin dan tembakan. Tunduk untuk mengurangkan bunyi. Tembakan berturut-turut boleh menarik gelombang tambahan. Beralih dari lokasi bunyi untuk mengelak serbuan.","Awasi mutasi bersayap, zombi berkapak dan askar upahan. Zombi lebih kuat pada waktu malam."],["Rumah, tanah dan utiliti","Tekan U atau Kem di tanah lapang. Sediakan 3 kayu dan 1 besi untuk lantai. Naik taraf di Bahan Binaan Jati. Tekan Kem semula untuk menjejaknya.","Satu tapak peribadi. Untuk bunker, lengkapkan kem hingga tahap 5 dan sediakan 3 kayu, 5 besi dan 2 alat ganti."],["Serbuan dan perlindungan harta","Hidupkan penjana untuk mengelakkan kerosakan semasa Malam Berdarah. Baiki kem di pos dengan kayu. Dekati pintu aras bawah di luar zon selamat. Buka Ikhtiar dan pilih Benteng. Sediakan 3 kayu dan 1 besi. Hos mengurus satu benteng yang boleh dipecahkan zombi.","Serbuan melibatkan stok klan dalam talian sahaja. Had asal ialah 10% dengan perlindungan 24 jam selepas serbuan. GM boleh melaras had."],["Dari penjaja kepada pemilik lot","Di kota pilih Rumah → Urus gerai makanan. Tapak berharga 2,000 Kupang. Bekalkan ikan dan hasil kebun. Kutip hasil di gerai.","Jualan berjalan semasa bermain sahaja. Tiada pelan lot tersuai."],["Ekonomi yang digerakkan pemain","Cari papan tanda di Jalan Meranti. Tekan C di dalam premis untuk urusan khusus di situ. Tab membuka beg.","Cari Pedagang Misteri di lot 09. Tekan C di dalam kedai. Pilih barang daripada beg dan tetapkan jumlah harga dalam Kupang."],["Urus niaga, kerja dan kepercayaan","Tekan K untuk kontrak bekalan. Terima satu, dapatkan dua unit barang dan serah di pos yang ditetapkan.","Pasar pemain memegang barang sehingga dibeli atau dibatalkan. Penjual menerima Kupang walaupun di luar talian."],["Kerjaya dan 30 kemahiran","Pilih satu daripada tiga halaman dalam menu K. Setiap kontrak selesai menambah tiga mata dalam bidangnya. Setiap 20 peningkatan memberi satu mata. Buka Ikhtiar dan pilih Kemahiran untuk menambah muatan beg, meningkatkan rawatan, menjimatkan petrol dan banyak lagi.","30 bidang mempunyai kontrak bekalan. Sebahagian latihan seperti menyelam belum lengkap."],["Ladang, hidupan dan teman","Pergi ke Pusat Hidupan Liar untuk enam habitat. Dekati haiwan dalam jarak 18 meter untuk merekod penemuan. Berhenti di laut dan tekan E untuk memancing. Tekan E sekali lagi ketika ikan menyambar.","60 spesies menggunakan beberapa bentuk asas. Pergerakan haiwan disimulasikan pada peranti sendiri. Pembiakan dan anjing peliharaan belum tersedia."],["Kenderaan dan perjalanan","Cari kenderaan terbiar dan dekati untuk membaikinya dengan 2 alat ganti, 2 besi dan 1 petrol. Tekan V untuk naik atau turun. Berhenti untuk memindahkan barang.","Lokasi parkir, minyak dan muatan disimpan mengikut kenderaan."],["Musim, berita dan kehidupan sosial","Siang 25 minit, malam 15 minit. Masa dan cuaca mengikut pelayan. Bersedia menghadapi langit mendung, hujan dan ribut.","Musim, berita dan sukan belum lengkap."],["Tetapan dunia","Sesi percubaan menggunakan tetapan dunia yang sama untuk semua pemain.","Panel GM laman asal kekal berasingan."],["Sasaran grafik dan bunyi","Menu utama / Tetapan / Sinematik untuk tetapan tertinggi. Hidupkan paparan kadar bingkai dan turunkan kualiti jika tersangkut. Bunyi dan kelantangan boleh dilaras di atas.","Visual masih bergaya 3D. Perincian fotorealistik dan prestasi telefon belum disahkan."],["Keputusan sebelum pembangunan","","Bab ini ialah keputusan reka bentuk. Had rampasan, ekonomi, kos dan sasaran pemain serentak belum dimuktamadkan."]]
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
 if(!sedia28||!pos38.kedai||pos38.kunci||tel.open)return
 document.exitPointerLock?.();clearPad()
 window.pemainRN.SendMessage('Sentosa','Telefon','buka')
 tel.showModal();tel.dataset.lot='09';buka('pasar38')
}
function beg39(){
 if(!sedia28||!window.rnSimpanan)return null
 const {stok,tunai,beg,bakat37,niaga39,kredit39,beza39}=JSON.parse(window.rnSimpanan)
 return {stok,tunai,beg,bakat37,niaga39:niaga39||0,kredit39:kredit39||0,beza39:beza39?.length===12?beza39:Array(12).fill(0)}
}
function selaras39(d){
 const asal=beg39()
 if(!asal||!d.resit)return false
 if(d.resit.niaga39>asal.niaga39)window.pemainRN.SendMessage('Sentosa','Selaras39',JSON.stringify(d.resit))
 const b=beg39()
 if(b.niaga39!==d.resit.niaga39||b.kredit39!==d.resit.kredit39||b.beza39.some((v,i)=>v!==d.resit.beza39[i]))return false
 d.stok=b.stok;d.kupang=b.tunai;return true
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
 paparLokasi()
 if(memuat||sibuk||Date.now()-tarikh<20000||!sedia28||location.protocol==='file:')return
 memuat=true;tarikh=Date.now()
 const tanda=semak
 try{
  const a=await panggil47('/api/pasar38',{cache:'no-store',signal:AbortSignal.timeout(12000)})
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
 tag(c,'b','Pada peranti');info(c,nama(data))
 tag(c,'b',d.versi?'Di awan · Versi '+d.versi:'Di awan');info(c,d.versi?nama(d.data)+' · '+masa(d.masa):'Belum ada salinan.')
 info(c,'Sesi tetamu terikat pada pelayar ini. Pilihan topi, respirator dan beg galas disimpan pada peranti ini.')
 const r=bar(c)
 btn(r,'Simpan ke awan',()=>sahkan('Simpan '+nama(data)+(d.versi?' untuk menggantikan '+nama(d.data):' untuk tetamu ini')+'?',()=>buka(tab,{asal:d.versi,data})),!!data,true)
 btn(r,'Pulihkan',()=>sahkan('Gantikan simpanan peranti ini dengan '+nama(d.data)+'? Salinan lama disandarkan pada peranti.',()=>{msg.textContent='Jika pemulihan gagal, kembali ke menu utama.';window.pemainRN.SendMessage('Sentosa','PulihAwan',padanAwan48(d))}),!!d.versi&&(!data||(JSON.parse(d.data).niaga39||0)>=(JSON.parse(data).niaga39||0)))
 if(sedia28)info(c,'Salinan yang lebih lama daripada urus niaga terakhir tidak boleh menggantikan beg semasa.')
}
function niaga(d){
 const kaunter=sedia28&&pos38.kedai&&!pos38.kunci
 const c=kad('Beg anda  /  '+d.kupang.toLocaleString('ms-MY')+' Kupang')
 info(c,'Barang diambil terus daripada beg. Hasil jualan masuk ke baki Kupang yang sama walaupun anda di luar talian.')
 paparkan(c,d.stok)
 if(!kaunter)return
 else {
  info(c,'Harga ialah jumlah untuk satu tawaran. Barang disimpan sehingga terjual atau dibatalkan.')
  if(d.stok.some(v=>v>0)){
   const a=kad('Jual terus daripada beg'),r=bar(a),i=barang(r,d.stok),bil=medan(r,'Bilangan','number',1),harga=medan(r,'Jumlah Kupang','number',10,100000)
   btn(a,'Senaraikan barang',()=>{const n=+bil.value,j=+i.value,h=+harga.value;if(!bil.checkValidity()||!harga.checkValidity()||n<1||n>d.stok[j]||h<1){msg.textContent='Semak stok, bilangan dan jumlah harga.';tel.scrollTop=0;return}
    sahkan('Senaraikan '+jenis[j]+' × '+n+' pada jumlah '+h+' Kupang?',()=>ubah(d,'jual',{i:j,bil:n,harga:h}))},true,true)
  }
 }
 const a=kad('Tawaran pemain  /  '+d.jualan.length)
 if(!d.jualan.length)info(a,'Belum ada barang dijual.')
 for(const j of d.jualan){const r=bar(a),t=jenis[j.i]+' × '+j.bil+' · '+j.harga+' Kupang';tag(r,'span',t)
 btn(r,j.saya?'Batalkan jualan':'Beli',()=>sahkan((j.saya?'Batalkan jualan ':'Beli ')+t+'?',()=>ubah(d,j.saya?'batal':'beli',{id:j.id})),kaunter&&(j.saya||d.kupang>=j.harga),!j.saya)}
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
  const salin=t==='awan38'&&isi?asing48(isi.data):null;
  if(salin)isi={...isi,data:salin.data};
  const a=await panggil47(laluan,isi?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(isi),signal:AbortSignal.timeout(15000)}:{cache:'no-store',signal:AbortSignal.timeout(15000)})
  const d=await a.json()
  const disimpan48=a.ok&&salin&&simpanRupa48(d,salin.rupa);
  const sama=a.ok&&(t==='awan38'||selaras39(d))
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
