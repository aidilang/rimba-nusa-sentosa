'use strict';
function Dunia(papar,bunyi,WS=WebSocket){
 const endpoint='wss://yxqwgfjewfgcgboihwjt.supabase.co/realtime/v1/websocket?apikey=sb_publishable_SLRHg3Pn28LS5AjgwMce-Q_PdomIaFE&vsn=1.0.0';
 const id=Array.from(crypto.getRandomValues(new Uint32Array(3)),n=>n.toString(16).padStart(8,'0')).join('');
 const no=s=>1000+parseInt(s.slice(0,8),16)%9000;
 let jumlahLama=-1;let ws=null,ref=0,join,topic,zone=-1,on=false,stopped=false,retry,beat,guard,tries=0,prev=0,received=0,clock=0,seq=0;
 let bunyi37=[];let lawan36=[],upah=[];const users=new Map();let self=[],list=[],leader='',hits=[],rewards=0,shots=[],score=[],fire=0,old='',lastSound=0;
 // Rupa pilihan tidak menukar panjang susunan hos atau data cuaca dan pertempuran.
 let rupa44=0,gaya45=0;
 const sah44=n=>Number.isInteger(n)&&n>=1&&n<=1296?n:0;
 const koleksi46=[1,2,2,1,1,2,2,1,1,2,1,2];
 const sah45=(g,k)=>sah44(k)&&Number.isInteger(g)&&g>=1&&(g<=8?1+(g-1)%2:koleksi46[g-31])===1+(k-1)%2?g:0;
 function status(s){papar(s,no(id))}
 function reset(){bunyi37=[];lawan36=[];upah=[];jumlahLama=-1;users.clear();list=[];leader='';hits=[];rewards=0;shots=[];score=[];fire=0;old='';prev=0;clock=0}
 function raw(event,payload,room=topic){
 if(!ws||ws.readyState!==1)return;
 let msg={event,topic:room,payload,ref:String(++ref)};
 if(room!=='phoenix')msg.join_ref=join;
 ws.send(JSON.stringify(msg));return msg.ref
 }
 function send(x){if(on)raw('broadcast',{type:'broadcast',event:'dunia',payload:{...x,id}})}
 function sort(){
 const now=Date.now();
 for(const [k,p] of users)if(now-p.time>Math.max(8000,users.size*400))users.delete(k);
 list=[...users.keys()].sort().slice(0,32);
 let all=[id,...list].sort();
 let next=all.find(k=>k===id?self[7]:users.get(k).a[7])||all[0];
 if(next!==leader){hits=[];shots=[];bunyi37=[];leader=next;prev=0}
 if(on&&jumlahLama!==users.size){jumlahLama=users.size;status('Dalam talian · '+(users.size+1)+' di sini')}
 }
 function valid(a){
 if(!Array.isArray(a)||!a.every(n=>Number.isFinite(n)&&Math.abs(n)<20000))return false;
 const saizHos=zone===6?74:72;
 if(a.length!==9&&a.length!==saizHos)return false;
 if(zone===6&&a.length===saizHos&&[18,72,73].some(i=>!Number.isInteger(a[i])||a[i]<0||a[i]>1800))return false;
 if(a.length===saizHos&&(Math.abs(a[69])>6500||Math.abs(a[70])>6500||!Number.isInteger(a[71])||a[71]<0||a[71]>300||!Number.isInteger(a[64])||a[64]<0||!Number.isInteger(a[65])||a[65]<0||a[65]>511||a.slice(9,18).some(n=>!Number.isInteger(n)||n<0||n>(zone===6?109:99))))return false;
 if(a[0]!==zone||Math.abs(a[1]-(zone===6?12000:zone*320))>(zone===6?6501:160)||Math.abs(a[2])>300||Math.abs(a[3])>6501||a[5]<0||a[5]>100||a[6]<0||a[6]>24||!Number.isInteger(a[7])||a[7]<0||a[7]>9)return false;
 for(let k=19;k<a.length&&k<19+5*(zone>=6?9:4+zone);k+=5)if(!Number.isInteger(a[k])||a[k]<0||a[k]>(zone===6?40:zone===12&&k===59?32:16))return false;
 return true
 }
 function receive(m){
 if(!m||m.id===id||typeof m.id!=='string'||!/^[0-9a-f]{24}$/.test(m.id))return;
 if(m.bye){users.delete(m.id);sort();return}
 let p=users.get(m.id);
 if(m.lawan36){
 if(p&&m.to===id&&p.a[7]&&self[7]&&Number.isInteger(m.lawan36)&&m.lawan36>=5&&m.lawan36<=20&&lawan36.length<8&&Date.now()-(p.pvp36||0)>=340&&Math.hypot(p.a[1]-self[1],p.a[3]-self[3])<=160){p.pvp36=Date.now();lawan36.push([m.id,m.lawan36])}
 return}
 if(typeof m.teks==='string'){if(p&&m.teks.length<=150&&(!p.sebut||Date.now()-p.sebut>1400)){p.sebut=Date.now();window.rnTeks?.(no(m.id),m.teks)}return}
 if(!valid(m.a)||!Number.isSafeInteger(m.n)||p&&m.n<=p.n||!p&&users.size>=100)return;
 users.set(m.id,{pvp36:p?.pvp36,sebut:p?.sebut,a:m.a,n:m.n,time:Date.now(),rupa44:sah44(m.rupa44),gaya45:sah45(m.gaya45,m.rupa44)});if(!p||p.a[7]!==m.a[7])sort();
 if(!p)prev=0;
 if(id===leader&&m.fire===2&&bunyi37.length<8)bunyi37.push(m.id);
 if(m.fire&&Date.now()-lastSound>95&&Math.hypot(self[1]-m.a[1],self[3]-m.a[3])<38){lastSound=Date.now();bunyi(m.fire===1?6:5,0)}
 if(id===leader&&m.to===id&&Array.isArray(m.hits))for(let k of m.hits.slice(0,4))if(Number.isInteger(k)&&k>=11&&k<=94&&hits.length<40)hits.push([m.id,k]);
 if(leader===m.id&&Array.isArray(m.score))for(let h of m.score.slice(0,9)){if(h?.p===id&&Number.isInteger(h.n)&&h.n>=0&&h.n<(zone===6?70:60)&&upah.length<9)upah.push(1+h.n)}
 if(leader===m.id&&Array.isArray(m.score)&&m.score.includes(id))rewards=Math.min(9,rewards+1)
 }
 function disconnect(){
 clearInterval(beat);clearTimeout(guard);clearTimeout(retry);
 if(ws){let s=ws;ws=null;s.onclose=s.onerror=s.onmessage=s.onopen=null;s.close()}
 on=false;reset()
 }
 function fail(){
 disconnect();if(stopped)return;
 status('Solo · Menyambung semula.');retry=setTimeout(connect,Math.min(30000,1500*2**Math.min(tries++,5)))
 }
 function subscribe(){
 topic='realtime:rn-sentosa-net47-v1-zon-'+zone;join=String(ref+1);
 raw('phx_join',{config:{broadcast:{ack:false,self:false},presence:{enabled:false},private:false}});
 clearTimeout(guard);guard=setTimeout(fail,12000)
 }
 function connect(){
 if(stopped||zone<0)return;
 status('Menyambung.');
 try{ws=new WS(endpoint)}catch{return fail()}
 guard=setTimeout(fail,15000);
 ws.onopen=()=>{received=Date.now();subscribe();beat=setInterval(()=>{if(Date.now()-received>44000)return fail();raw('heartbeat',{},'phoenix')},18000)};
 ws.onclose=ws.onerror=fail;
 ws.onmessage=e=>{
 if(typeof e.data!=='string'||e.data.length>8192)return;
 let m;try{m=JSON.parse(e.data)}catch{return}
 received=Date.now();if(m.topic!==topic||m.join_ref&&m.join_ref!==join)return;
 if(m.event==='phx_error'||m.event==='phx_close')return fail();
 if(m.event==='phx_reply'&&m.ref===join){
 if(m.payload?.status!=='ok')return fail();
 clearTimeout(guard);tries=0;on=true;sort()
 }else if(on&&m.event==='broadcast'&&m.payload?.event==='dunia')receive(m.payload.payload)
 }
 }
 function move(z){
 if(z===zone)return;
 if(on){send({bye:true});raw('phx_leave',{})}
 zone=z;self=[];rupa44=gaya45=0;on=false;reset();
 if(stopped)return;
 if(ws?.readyState===1)subscribe();else if(!ws)connect()
 }
 function flush(count){
 if(!on)return;
 const now=Date.now();
 if(now-clock>=500){sort();clock=now}
 const n=1+users.size,dt=Math.min(2000,Math.max(100,Math.ceil(1000*n*n/78)));
 let a=Array.from({length:leader===id?(zone===6?74:72):9},(_,i)=>self[i]??0);
 let sign=a.slice(0,6).concat(a.slice(7),rupa44,gaya45).join(',');
 if(now-prev<(fire||shots.length||score.length?100:dt)||now-prev<Math.max(2100,dt)&&!fire&&!shots.length&&!score.length&&(n===1||sign===old))return;
 send({n:++seq,a,fire,to:leader,hits:shots,score,rupa44:rupa44||undefined,gaya45:gaya45||undefined});prev=now;old=sign;fire=0;shots=[];score=[]
 }
 return {hos(){let u=new URL(endpoint);return {api:'https://'+u.host,awam:u.searchParams.get('apikey')}},kirim(t){
 if(!on||!Number.isFinite(self[1]))return false
 let teks=t??('SOS · Tolong! Timur '+Math.round(self[1]-(zone===6?12000:zone*320))+' m / Utara '+Math.round(self[3])+' m')
 send({teks});window.rnTeks?.(no(id),teks);return true
 },input(k){
 if(k===1136){let a=lawan36.shift();if(!on||!a)return 0;let i=list.indexOf(a[0]);return i<0?0:100*(i+1)+a[1]}
 if(k===1137){while(bunyi37.length){const i=list.indexOf(bunyi37.shift());if(i>=0)return i+1}return 0}
 if(k===1111)return no(id);
 if(!on)return 0;
 const l=users.get(leader)?.a;
 if(k>=1138&&k<=1140)return l?.[k-1069]??0;
 if(k===1000)return l?.length>9?2:1;
 if(k===1110)return list.length;
 if(k>=2400&&k<2432)return users.get(list[k-2400])?.gaya45||0;
 if(k>=2000){let i=Math.floor((k-2000)/10),f=k%10,s=list[i];return !s?0:f===0?no(s):f===9?users.get(s).rupa44:users.get(s).a[f]||0}
 if(k===1100){while(hits.length){let [s,v]=hits.shift(),i=list.indexOf(s);if(i>=0)return (i+1)*100+v}return 0}
 if(k===1103)return upah.shift()||0;
 if(k===1101){if(!rewards)return 0;rewards--;return 1}
 return l?.[k-1001]??0
 },event(k,v){
 if(k===1136){const to=list[Math.floor(v/100)-1];if(to)send({to,lawan36:v%100});return}
 if(k===1110){move(v);return}
 if(k===1144){rupa44=sah44(v);gaya45=0;return}
 if(k===1145){gaya45=sah45(v,rupa44);return}
 if(!on)return;
 if(k===1000)flush(v);
 else if(k===1100){if(shots.length<4)shots.push(v)}
 else if(k===1101){if(list[v-1])score.push(list[v-1])}
 else if(k===1103){const p=list[Math.floor(v/100)-1];if(p)score.push({p,n:v%100})}
 else if(k===1102)fire=v;
 else self[k-1001]=Math.round(v*100)/100
 },leave(){send({bye:true});stopped=true;disconnect()},start(){stopped=false;connect()}}
}



