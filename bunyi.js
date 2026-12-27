'use strict';
function binaBunyi(){
 let ctx,out,noise,wet,motor,vol=.62;try{const v=+(localStorage.getItem('rn.kuat')??.62);if(v>=0&&v<=1)vol=v}catch{}
 const now=()=>ctx.currentTime;
 function node(type,to){const n=ctx['create'+type]();n.connect(to);return n}
 function filter(to,mode,f,q=.7){let n=node('BiquadFilter',to);n.type=mode;n.frequency.value=f;n.Q.value=q;return n}
 function gain(to,v){let n=node('Gain',to);n.gain.value=v;return n}
 function main(){
 if(ctx){if(ctx.state==='suspended')ctx.resume();return}
 ctx=new (window.AudioContext||window.webkitAudioContext)();
 const limit=node('DynamicsCompressor',ctx.destination);limit.threshold.value=-12;limit.ratio.value=8;limit.attack.value=.002;limit.release.value=.15;
 out=gain(limit,vol);
 noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
 const a=noise.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;
 wet=gain(out,0);loop(filter(wet,'lowpass',4200));loop(filter(wet,'bandpass',750,1));
 motor=gain(out,0);const m=node('Oscillator',filter(motor,'lowpass',230));m.type='sawtooth';m.frequency.value=51;m.start();motor.osc=m;
 loop(filter(motor,'lowpass',310));
 ctx.resume()
 }
 function loop(to){let n=node('BufferSource',to);n.buffer=noise;n.loop=true;n.start()}
 function fx(f,end,length,v,delay=0,wave='noise',mode='lowpass',attack=.002){
 let t=now()+delay,g=gain(out,0),n,p;
 if(wave==='noise'){let b=filter(g,mode,f,1.2);n=node('BufferSource',b);n.buffer=noise;p=b.frequency}
 else{n=node('Oscillator',g);n.type=wave;p=n.frequency}
 p.setValueAtTime(f,t);p.exponentialRampToValueAtTime(end,t+length);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+length);
 if(wave==='noise')n.start(t,Math.random()*2);else n.start(t);n.stop(t+length+.01)
 }
 function send(k,v){
 if(!ctx)return;
 if(k===1){wet.gain.setTargetAtTime(v*.031,now(),.24);return}
 if(k===2){motor.gain.setTargetAtTime(v*.085,now(),.08);motor.osc.frequency.setTargetAtTime(42+43*Math.max(0,v-1),now(),.11);return}
 if(k===5){
 const s=(v?1.2:1)*(.95+Math.random()*.1);
 fx(13600,1050,.135,1.35);fx(1800,110,.46,1.65);fx(189*s,41,.33,.84,0,'sine');
 fx(5400,740,.36,.19,.079);fx(2300,320,.64,.16,.16);fx(7300,4100,.08,.14,.084,'noise','bandpass');
 }else if(k===3){fx(v?3600:1700,380,.18,.19);fx(160,62,.14,.19,0,'sine');fx(3700,1400,.17,.055,.058)}
 else if(k===4){let b=80+Math.random()*16;fx(b,39,1.27,v*.16,0,'sawtooth','lowpass',.22);fx(420,190,1.36,.46*v,0,'noise','bandpass',.18);fx(b*1.03,48,1.04,v*.24,.042,'triangle','lowpass',.19)}
 else if(k===6){fx(1000,260,.27,.65,0,'noise','bandpass',.074)}
 else if(k===7||k===12){
 const d=Math.max(.7,Math.min(1.1,v||1));
 function ketak(t,a){
 fx(9800,2050,.081,.86*a,t,'noise','bandpass');
 fx(1540,430,.137,.66*a,t+.004,'noise','lowpass');
 fx(260,85,.089,.25*a,t+.002,'triangle');
 fx(3280,2920,.064,.115*a,t+.006,'sine');fx(1960,1600,.082,.105*a,t+.01,'triangle');
 fx(1190,520,.12,.24*a,t+.013,'noise','bandpass');
 fx(6700,2900,.052,.37*a,t+.029,'noise','highpass');}
 ketak(0,.79);
 if(k===7){
 fx(2200,490,d*.19,.43,d*.067,'noise','bandpass',.036);
 ketak(d*.19,.65);fx(580,4200,d*.21,.51,d*.34,'noise','bandpass',.052);
 ketak(d*.55,1.12);ketak(d*.601,.56);
 fx(4900,1250,d*.12,.55,d*.74,'noise','bandpass',.023);ketak(d*.78,.78);ketak(d*.92,1.13);}
 }
 else if(k===8||k===9){fx(320,58,.33,k===8?.98:.56,.041);fx(1100,140,.23,.44,.05);fx(109,44,.19,.46,.045,'sine')}
 else if(k===38){fx(460,62,.54,.24*v,0,'noise','lowpass');fx(230,48,2.4,.38*v,.11,'noise','lowpass');fx(105,36,1.8,.15*v,.23,'sine')}
 else if(k===11)fx(3200,700,.085,.14)
 }
 return {main,send,get vol(){return vol},set vol(v){vol=v;try{localStorage.setItem('rn.kuat',v)}catch{}if(out)out.gain.setTargetAtTime(v,now(),.015)}}
}
