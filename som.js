/* som: nasce mudo. só liga quando a pessoa escolhe. tudo aqui é feito na hora, menos a voz dela, que já estava gravada */
let somLigado=false,ctx=null,mestre=null,chiado=null;
function audio(){if(!somLigado)return null;try{if(!ctx){ctx=new(window.AudioContext||window.webkitAudioContext)();mestre=ctx.createGain();mestre.gain.value=.5;mestre.connect(ctx.destination);chiado=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);const d=chiado.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ctx.state!=='running')ctx.resume();return ctx}catch(e){return null}}
function nota(f,em=0,dur=.3,g=.18,ate=0,tipo='triangle'){const a=audio();if(!a)return;const t=a.currentTime+em+.01,o=a.createOscillator(),v=a.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(ate)o.frequency.exponentialRampToValueAtTime(ate,t+dur*.9);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.015);v.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(v);v.connect(mestre);o.start(t);o.stop(t+dur+.05)}
function ruido(em,dur,g,f0,f1,tipo='bandpass',q=1){const a=audio();if(!a)return;const t=a.currentTime+em+.01,s=a.createBufferSource(),f=a.createBiquadFilter(),v=a.createGain();s.buffer=chiado;s.loop=true;f.type=tipo;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+Math.min(.02,dur*.25));v.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(v);v.connect(mestre);s.start(t,Math.random()*.5);s.stop(t+dur+.05)}
const X={
 toque(){nota(392,0,.25);nota(587,.09,.45)},acende(){ruido(0,.9,.3,300,1500,'lowpass');nota(196,0,.5,.1,392,'sine');nota(587,.3,.3);nota(784,.4,.7,.14)},salva(){nota(392,0,.3);nota(587,.1,.4);nota(784,.2,.7,.14)},apaga(){ruido(0,1.1,.2,900,300,'lowpass');nota(330,0,1.1,.11,84,'sine')},engole(){nota(420,0,.22,.14,130,'sine')},
 tapa(){ruido(0,.1,.6,1900,500);nota(180,0,.14,.34,55,'sine')},voa(){ruido(0,.3,.34,500,2800)},toc(){nota(420+Math.random()*260,0,.09,.14,180,'sine')},boing(f=170,g=.15){for(let i=0;i<8;i++)nota(f*(1+(i%2?.42:0)+i*.07),i*.048,.075,g*(1-i/9))},tic(i=0){nota(1500+i*70,0,.05,.08,0,'square')},
 buzina(){for(const e of[0,.24])for(const f of[349,440])nota(f,e,.18,.1,0,'square')},motor(d=1){nota(62,0,d,.2,150,'sawtooth');ruido(0,d,.2,260,520,'lowpass')},bipe(i){nota(620*1.122**i,0,.08,.11,0,'square')},caixa(){ruido(0,.07,.4,3200,2600);nota(1568,.07,.45,.13,0,'sine');nota(2093,.14,.8,.15,0,'sine')},freia(){nota(1150,0,.5,.06,620,'sawtooth');ruido(0,.45,.2,2600,1500)},
 sopra(){ruido(0,.5,.5,420,1500,'lowpass')},pisa(){nota(105,0,.12,.42,45,'sine');ruido(0,.05,.25,500,250,'lowpass')},bam(){ruido(0,.16,.8,420,120,'lowpass');nota(88,0,.22,.45,40,'sine')},passaro(){[0,.13,.27,.8,.92].forEach((e,i)=>nota(2500+i%3*260,e,.1,.06,3300-i%2*500,'sine'))},risco(){ruido(0,.18,.5,900,4200);ruido(.17,.16,.4,3800,700)},
 carimba(){nota(150,0,.12,.4,62,'sine');ruido(0,.05,.4,1500,700)},agua(){ruido(0,1.1,.16,2600,3400)},louca(){[2350,1900,2700].forEach((f,i)=>nota(f,i*.05,.3,.06,0,'sine'));ruido(0,.09,.24,5200,3000,'highpass')},torcida(){ruido(0,1.2,.3,700,1300,'bandpass',.6)},festa(){[523,659,784,659,880].forEach((f,i)=>nota(f,i*.13,.2,.14))},fogo(){ruido(0,.35,.3,500,1700,'lowpass')}
};
const vibra=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};

/* ---------- a voz dela: gravada, num tocador comum. tocador comum fala mesmo com o iPhone no silencioso; o motor de efeitos, não ---------- */
let VOZES=null,pedeV=null,nV=0,filaV=[],esperaV=0;const urlV=new Map(),bico=new Audio();bico.preload='auto';
const trazVoz=()=>pedeV||(pedeV=fetch('vozes.json?v=c716e9eb').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>VOZES=j).catch(()=>{pedeV=null}));
const som_=(b,t)=>URL.createObjectURL(new Blob([b],{type:t})),urlDe=n=>{if(!urlV.has(n))urlV.set(n,som_(Uint8Array.from(atob(VOZES[n]),y=>y.charCodeAt(0)),'audio/mpeg'));return urlV.get(n)};
/* um sopro mudo no toque da pessoa: é o que deixa o navegador falar sozinho depois */
function soltaBico(){const n=800,v=new DataView(new ArrayBuffer(44+n)),p=(o,s)=>[...s].forEach((x,i)=>v.setUint8(o+i,x.charCodeAt(0)));p(0,'RIFF');v.setUint32(4,36+n,true);p(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);p(36,'data');v.setUint32(40,n,true);for(let i=0;i<n;i++)v.setUint8(44+i,128);bico.src=som_(v.buffer,'audio/wav');bico.play().catch(()=>{})}
function tocaV(){const n=filaV.shift();if(!n)return;bico.src=urlDe(n);bico.play().catch(()=>{})}
bico.addEventListener('ended',()=>{const n=nV;esperaV=setTimeout(()=>n===nV&&tocaV(),120)});
function calaV(){nV++;filaV=[];clearTimeout(esperaV);if(!bico.paused)bico.pause()}
async function falaV(nomes){if(!somLigado||!nomes||!nomes.length)return;calaV();const n=nV;await trazVoz();if(n!==nV||!VOZES||!somLigado)return;filaV=nomes.filter(x=>VOZES[x]);tocaV()}
const falando=()=>!bico.paused&&!bico.ended;
document.addEventListener('visibilitychange',()=>{if(document.hidden)calaV()});
