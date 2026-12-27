'use strict';
const el=id=>document.getElementById(id),audioRN=binaBunyi(),pad=el('pad'),canvas=el('c'),key={},last={},ptr=new Map();
let touch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>1&&/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent),playing=false,volSimpan=.62;
function label(){el('kuat').value=100*audioRN.vol;el('audio').textContent=audioRN.vol?'Bunyi':'Senyap'}
label();
document.body.classList.toggle('sentuh',touch);
for(const e of ['pointerdown','keydown'])window.addEventListener(e,()=>{audioRN.main()},{capture:true});
el('audio').onclick=()=>{if(audioRN.vol){volSimpan=audioRN.vol;audioRN.vol=0}else audioRN.vol=volSimpan;label();audioRN.send(11,1);canvas.focus()};
el('kuat').oninput=e=>{audioRN.vol=e.target.value/100;label()};
el('penuh').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{el('penuh').textContent='Guna mod melintang'}canvas.focus()};
document.onfullscreenchange=()=>el('penuh').textContent=document.fullscreenElement?'Kecilkan':'Skrin penuh';
function clearPad(){ptr.clear();for(let i in key)key[i]=0;pad.querySelectorAll('.tekan').forEach(b=>b.classList.remove('tekan'));el('tuas').firstChild.style.transform=''}
window.addEventListener('blur',()=>{clearPad();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearPad()});
window.rn={
 input(k){if(k===999)return +touch;let v=key[k]||0;if(k<500||k===901||k===910||k===911)key[k]=0;return v},
 event(k,v){
 if(k===0){if(playing!==!!v){playing=!!v;if(!playing&&document.pointerLockElement===canvas)document.exitPointerLock();document.body.classList.toggle('main',playing);clearPad();window.saiz36?.()}return}
 if(k===10){setTimeout(()=>location.reload(),300);return}
 if(k<=2&&v===last[k])return;last[k]=v;audioRN.send(k,v)
 }};
window.addEventListener('pointerdown',()=>{delete last[1];delete last[2]});
window.addEventListener('keydown',e=>{if((playing||(!sedia28&&document.activeElement===canvas))&&!document.querySelector('dialog[open]')&&!e.repeat&&e.key==='Tab'){e.preventDefault();if(playing&&document.activeElement!==canvas)key[9]=1}});
// Semasa bermain, hantar M melalui laluan yang sama dengan butang Peta.
window.addEventListener('keydown',function peta41(e){
 if(!playing||e.ctrlKey||e.altKey||e.metaKey||e.isComposing||document.querySelector('dialog[open]'))return;
 if(e.code!=='KeyM'&&e.key!=='m'&&e.key!=='M')return;
 e.preventDefault();e.stopImmediatePropagation();
 if(!e.repeat)key[109]=1;
},true);
canvas.addEventListener('contextmenu',e=>e.preventDefault());
let bebasTetikus=false;
canvas.addEventListener('click',()=>{if(playing&&!touch&&!document.pointerLockElement&&!bebasTetikus&&document.hasFocus()&&document.visibilityState==='visible'){try{canvas.requestPointerLock?.()?.catch(()=>{bebasTetikus=true})}catch{bebasTetikus=true}}});
document.addEventListener('pointerlockerror',()=>{bebasTetikus=true});
window.addEventListener('keydown',e=>{if(playing&&!document.querySelector('dialog[open]')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))e.preventDefault()});
function btn(txt,id,x,y,style=''){
 let b=document.createElement('button');b.textContent=txt;b.dataset.k=id;b.className=style;
 b.style[x<0?'right':'left']=Math.abs(x)+'vmin';b.style.bottom=y+'vmin';pad.append(b)}
btn('Tembak',901,-6,12,'api');btn('Bidik',900,-4,34);btn('Isi',114,-21,34);btn('Pukul',98,-28,15);btn('Guna',101,-39,32,'guna');btn('Lompat',32,-45,10);
btn('Lari',804,6,45);btn('Tunduk',806,23,45);btn('Naik',118,40,45);btn('Lampu',102,42,26);btn('Rusa',103,42,9);
for(const [i,[txt,k]] of [['Beg',9],['Peta',109],['Kedai',99],['Balut',113],['Kerjaya',107],['Tangan',120]].entries()){
 btn(txt,k,1,0);let b=pad.lastChild;b.style.cssText='top:11%;left:calc(50% + '+((i-2.5)*14-6.5)+'vmin);height:9vmin;width:13vmin;border-radius:2vmin;font-size:2.6vmin'}
for(let i=0;i<3;i++){
 btn(String(i+1),49+i,1,0);pad.lastChild.style.cssText='bottom:1%;left:calc(50% + '+((i-1)*11-5)+'vmin);height:8vmin;width:10vmin;border-radius:1.3vmin;font-size:3vmin';}
function joy(e){
 const c=el('tuas').getBoundingClientRect(),x=e.clientX-c.left-c.width/2,y=e.clientY-c.top-c.height/2,r=c.width*.33,s=Math.max(r,Math.hypot(x,y));
 key[912]=Math.abs(x/s)<.13?0:x/s;key[913]=Math.abs(y/s)<.13?0:-y/s;
 el('tuas').firstChild.style.transform='translate('+r*x/s+'px,'+r*y/s+'px)'}
pad.onpointerdown=e=>{
 e.preventDefault();pad.setPointerCapture(e.pointerId);let b=e.target.closest('button'),k=Number(b?.dataset.k),stick=!!e.target.closest('#tuas');
 ptr.set(e.pointerId,{x:e.clientX,y:e.clientY,k,b,stick});
 if(stick)joy(e);
 if(b){b.classList.add('tekan');key[k]=1;if(k===101)key[601]=1;if(k===901)key[902]=1}
};
pad.onpointermove=e=>{
 const a=ptr.get(e.pointerId);if(!a)return;
 if(a.stick)joy(e);else if(!a.b||a.k===901||a.k===900){
 let s=57/innerHeight;key[910]=(key[910]||0)+(e.clientX-a.x)*s;key[911]=(key[911]||0)-(e.clientY-a.y)*s;a.x=e.clientX;a.y=e.clientY}
};
pad.onlostpointercapture=pad.onpointercancel=pad.onpointerup=e=>{
 let a=ptr.get(e.pointerId);if(!a)return;ptr.delete(e.pointerId);
 if(a.stick){key[912]=key[913]=0;el('tuas').firstChild.style.transform=''}
 if(a.b){a.b.classList.remove('tekan');if(a.k===101)key[601]=0;if(a.k===901)key[902]=0;else if(a.k>=500)key[a.k]=0}
};
el('ujiIsi').onclick=()=>{audioRN.main();audioRN.send(7,1.05);canvas.focus()};
el('dengar').onclick=()=>{audioRN.main();if(!audioRN.vol){audioRN.vol=volSimpan;label()}audioRN.send(5,0);canvas.focus()};
const asalRN=rn.event;rn.event=(k,v)=>{if(!k&&playing!==!!v)el('ujiIsi').hidden=el('dengar').hidden=!!v;asalRN(k,v)};
function tunjukJenis(){document.body.classList.toggle("sentuh",touch);el("tukar").textContent=touch?"Kawalan PC":"Kawalan sentuh"}
tunjukJenis();
el("tukar").onclick=()=>{touch=!touch;clearPad();tunjukJenis();canvas.focus()};



for(const [b,k] of [['ubah36',112],['tapak36',117],['ikhtiar37',121]]) el(b).onclick=()=>{if(playing){key[k]=1;canvas.focus()}};
