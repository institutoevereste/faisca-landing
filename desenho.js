/* o traço da Faísca, copiado do app: faisca-v5/base.html e faisca-v5/historia/desenho.js. aqui só se desenha, nada se decide */
/* c é a tela da vez. A é a cena da vez. T é o tempo da página */
let c=null,A=null,T=0,ferve=0;
const TAU=Math.PI*2,TINTA='#12151C',CLARO='#E9EBEE',LARANJA=[255,75,31];
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),passa=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const mq=matchMedia('(prefers-reduced-motion: reduce)'),parado=()=>mq.matches;
const ac=(s,i)=>{const v=Math.sin(s*127.1+i*311.7)*43758.5453;return(v-Math.floor(v))*2-1};
const saida=t=>1-(1-t)**3,meio=t=>t<.5?4*t*t*t:1-(-2*t+2)**3/2,entraE=t=>t*t*t;
const mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],rgb=(a,o=1)=>`rgba(${a[0]|0},${a[1]|0},${a[2]|0},${o})`;

/* ---------- olhos: rabisco, sempre fechados ---------- */
const N=26;
function pontos(p){const d=[0];for(let i=1;i<p.length;i++)d.push(d[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));const L=d.at(-1),o=[];let j=0;for(let i=0;i<N;i++){const q=L*i/(N-1);while(j<p.length-2&&d[j+1]<q)j++;const t=clamp((q-d[j])/(d[j+1]-d[j]||1));o.push([lerp(p[j][0],p[j+1][0],t),lerp(p[j][1],p[j+1][1],t)])}return o}
const curva=f=>pontos(Array.from({length:31},(_,i)=>f(i/15-1)));
const RISCO={dorme:curva(x=>[x,.55*(1-x*x)-.2]),feliz:curva(x=>[x,-.8*(1-x*x)+.4]),reta:pontos([[-.95,.05],[.95,0]]),curta:pontos([[-.5,0],[.5,.03]]),aperta:pontos([[.85,-.75],[-.75,0],[.85,.75]]),triste:curva(x=>[x,.42*x+.28*(1-x*x)-.1]),leve:curva(x=>[x*.95,.2*(1-x*x)]),
  xis:pontos([[-.7,-.7],[.7,.7],[0,0],[.7,-.7],[-.7,.7]]),onda:curva(x=>[x*1.1,.32*Math.sin(x*6.2)]),espiral:pontos(Array.from({length:60},(_,i)=>{const a=i/59*TAU*2.2,r=i/59*1.1;return[Math.cos(a)*r,Math.sin(a)*r]}))};
const treme=(s,i)=>{const k=i/4.5,a=Math.floor(k),t=k-a;return lerp(ac(s,a),ac(s,a+1),t*t*(3-2*t))};
function traco(p,w,cor,am,sd,q=1){const n=p.length,u=(n-1)*clamp(q),m=Math.floor(u);if(q<=0)return;c.beginPath();for(let i=0;i<=m;i++){const x=p[i][0]+treme(sd+ferve,i)*am,y=p[i][1]+treme(sd+ferve+9,i)*am;if(!i)c.moveTo(x,y);else if(i<m){const X=p[i+1][0]+treme(sd+ferve,i+1)*am,Y=p[i+1][1]+treme(sd+ferve+9,i+1)*am;c.quadraticCurveTo(x,y,(x+X)/2,(y+Y)/2)}else c.lineTo(x,y)}c.lineWidth=w;c.strokeStyle=cor;c.stroke()}
/* placas do carvão: células em volta de treze sementes, com o calor aparecendo nas frestas */
const PLACAS=(()=>{const s=[[.06,.03]];for(let i=0;i<5;i++){const a=i/5*TAU+.5+ac(1,i)*.22;s.push([Math.cos(a)*(.5+ac(2,i)*.06),Math.sin(a)*(.5+ac(3,i)*.06)])}for(let i=0;i<8;i++){const a=i/8*TAU+.2+ac(4,i)*.2;s.push([Math.cos(a)*(.96+ac(5,i)*.05),Math.sin(a)*(.96+ac(6,i)*.05)])}
  return s.map((p,i)=>{let g=Array.from({length:40},(_,k)=>[Math.cos(k/40*TAU)*1.12,Math.sin(k/40*TAU)*1.12]);s.forEach((q,j)=>{if(i===j)return;const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,nx=p[0]-q[0],ny=p[1]-q[1],d=v=>(v[0]-mx)*nx+(v[1]-my)*ny,o=[];g.forEach((v,k)=>{const z=g[(k+1)%g.length],a=d(v),b=d(z);if(a>=0)o.push(v);if(a*b<0){const t=a/(a-b);o.push([lerp(v[0],z[0],t),lerp(v[1],z[1],t)])}});g=o});
    const cx=g.reduce((a,v)=>a+v[0],0)/g.length,cy=g.reduce((a,v)=>a+v[1],0)/g.length;return{c:[cx,cy],g,o:1-Math.min(1,Math.hypot(cx,cy))}})})();
const caixa=(x,y,w,h,r,cor)=>{c.fillStyle=cor;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};

/* ---------- o prédio ao amanhecer ---------- */
/* a,b céu. f cidade. w parede. t telhado. l luz acesa. e quarto escuro. q moldura. m cobertor. s sol */
const CEU=[{a:[15,61,82],b:[43,127,140],f:[31,98,114],w:[18,69,85],t:[35,112,127],l:[255,230,207],e:[8,34,44],q:[220,235,234],m:[47,118,134],s:[255,232,196]},
 {a:[74,44,92],b:[222,110,104],f:[120,58,92],w:[92,40,68],t:[134,62,86],l:[255,232,208],e:[34,16,36],q:[242,228,232],m:[104,54,92],s:[255,214,170]},
 {a:[255,127,102],b:[255,211,172],f:[236,139,118],w:[168,67,79],t:[207,106,104],l:[255,240,214],e:[77,28,47],q:[255,244,236],m:[138,59,82],s:[255,243,201]},
 {a:[255,182,118],b:[255,238,204],f:[238,162,122],w:[172,66,76],t:[214,114,106],l:[255,243,218],e:[77,28,47],q:[255,250,244],m:[138,59,82],s:[255,246,206]},
 {a:[142,206,226],b:[255,243,214],f:[176,208,208],w:[175,65,72],t:[220,122,110],l:[255,245,220],e:[77,28,47],q:[255,253,250],m:[138,59,82],s:[255,245,196]},
 {a:[79,185,227],b:[255,241,214],f:[143,208,221],w:[176,64,70],t:[224,128,112],l:[255,246,223],e:[77,28,47],q:[255,255,255],m:[138,59,82],s:[255,244,184]}];
const CID=[[0,26,58],[26,62,44],[62,84,70],[84,120,50],[120,152,34],[152,188,64],[188,214,48],[214,250,30],[250,280,60],[280,316,42],[316,344,66],[344,380,50],[380,402,74]];
const arco=(x,y,w,a,cor,l=3.4)=>{c.lineWidth=l;c.lineCap='round';c.strokeStyle=cor;c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y+a,x+w,y);c.stroke()};
/* a outra janela mostra o que tira a pessoa da cama */
const MOT={
 cafe(t){caixa(0,86,128,20,0,'#8A3B52');for(const i of[0,1,2]){c.lineWidth=4;c.lineCap='round';c.strokeStyle='rgba(138,59,82,.38)';c.beginPath();for(let k=0;k<12;k++){const y=36-k*2.6,x=50+i*13+Math.sin(k*.6+t*2.2+i)*3.4;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.lineWidth=7;c.strokeStyle='#FF4B1F';c.beginPath();c.arc(86,61,11,-1.5,1.5);c.stroke();caixa(40,43,46,40,[5,5,17,17],'#FF4B1F');caixa(33,82,60,6,3,'#FFF');arco(54,62,5,4,TINTA);arco(72,62,5,4,TINTA)},
 sol(t){bola(98,32,15+Math.sin(t*1.2),'#FFC67A');const m=Math.sin(t*1.1)*.05;c.save();c.translate(60,82);c.rotate(m);for(const[a,g]of[[-.75,'#23825A'],[.75,'#23825A'],[-.32,'#2F9A6B'],[.32,'#2F9A6B'],[0,'#3DB07D']]){c.save();c.rotate(a);c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-15,-32,0,-62);c.quadraticCurveTo(15,-32,0,0);c.fill();c.restore()}c.restore();caixa(40,78,40,28,[4,4,10,10],'#1C8F98')},
 bicho(t){const p='#9A5B34',e='#6E3C20';c.save();c.translate(92,96);c.rotate(.5+.38*Math.sin(t*8));caixa(-5,-36,10,40,5,p);c.restore();c.fillStyle=p;c.beginPath();c.ellipse(64,104,34,34,0,0,7);c.fill();bola(62,52,26,p);for(const s of[-1,1]){c.save();c.translate(62+s*23,40);c.rotate(s*-.35);c.fillStyle=e;c.beginPath();c.ellipse(0,9,8.5,17,0,0,7);c.fill();c.restore()}c.fillStyle='#FFF4EC';c.beginPath();c.ellipse(62,63,13,10,0,0,7);c.fill();c.fillStyle=TINTA;c.beginPath();c.ellipse(62,57.5,5,3.6,0,0,7);c.fill();arco(51,49,5,-5,TINTA);arco(73,49,5,-5,TINTA);caixa(58,67,8,9,4,'#FF6B57')},
 alguem(t){c.save();c.translate(92,92);c.rotate(.18*Math.sin(t*4.5));c.lineWidth=13;c.lineCap='round';c.strokeStyle='#1C8F98';c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(22,-12,18,-40);c.stroke();c.restore();bola(66,25,12,'#1C8F98');caixa(30,34,68,92,34,'#1C8F98');c.fillStyle='#F2A08C';c.fillRect(30,98,68,30);arco(52,66,7,-7,'#06282C');arco(76,66,7,-7,'#06282C');arco(64,79,7,6,'#06282C')},
 ideia(t){const k=.75+.25*Math.sin(t*1.6),g=c.createRadialGradient(64,46,6,64,46,62);g.addColorStop(0,`rgba(255,198,122,${k})`);g.addColorStop(1,'rgba(255,198,122,0)');c.fillStyle=g;c.fillRect(0,0,128,104);bola(64,44,25,'#FF4B1F');caixa(52,64,24,14,3,'#FF4B1F');caixa(53,79,22,5,2.5,'#381322');caixa(56,86,16,5,2.5,'#381322');arco(55,46,5,4,TINTA);arco(73,46,5,4,TINTA)},
 musica(t){caixa(22,50,84,46,12,'#1C8F98');bola(46,73,15,'#FFF4EC');bola(46,73,6+Math.sin(t*9)*1.2,'#12707A');caixa(70,62,26,7,3.5,'#FFF4EC');caixa(70,76,18,7,3.5,'#FFF4EC');for(const i of[0,1]){const u=(t*.35+i*.5)%1,x=46+i*34+Math.sin(u*6)*5,y=44-u*30;c.globalAlpha*=1;c.fillStyle=`rgba(138,59,82,${Math.sin(u*Math.PI)})`;c.beginPath();c.ellipse(x,y,5,4,-.4,0,7);c.fill();c.fillRect(x+3,y-17,2.6,17)}}
};

/* ---------- corpos ---------- */
const CREME='#FFF4EC',FOGO='#FF4B1F',TEAL='#1C8F98',TEAL2='#12707A',ESCURO='#0E5B63',OURO='#F2B33D',VINHO='#8A3B52',PESSEGO='#FFC67A',MAD='#9A5B34',MAD2='#7A4426',PELE=['#5C86A6','#D9A441','#7BAF6A','#B98BC9','#E08A6A','#6FBFC4'];
const bola=(x,y,r,cor)=>{c.fillStyle=cor;c.beginPath();c.arc(x,y,Math.max(0,r),0,7);c.fill()},poli=(p,cor)=>{c.fillStyle=cor;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()};
const em=(x,y,s,rot,f,sx=1,sy=1)=>{c.save();c.translate(x,y);c.rotate(rot||0);c.scale(s*sx,s*sy);f();c.restore()};
const letra=(s,f,cor,x=0,y=0,al='center')=>{c.font=`800 ${f}px "Bricolage Grotesque","Arial Black",sans-serif`;c.letterSpacing=-.035*f+'px';c.textAlign=al;c.textBaseline='alphabetic';c.fillStyle=cor;c.fillText(s,x,y+f*.34);const w=c.measureText(s).width;c.letterSpacing='0px';c.textAlign='left';return w};
const luz=(x,y,R,cor,o)=>{const g=c.createRadialGradient(x,y,R*.1,x,y,R);g.addColorStop(0,`rgba(${cor},${o})`);g.addColorStop(1,`rgba(${cor},0)`);c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)};
const quica=(t,w=15,z=.55)=>{if(t<=0)return 0;const d=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*t)*(Math.cos(d*t)+z*w/d*Math.sin(d*t))},passou=t=>1+2.7*(t-1)**3+1.7*(t-1)**2;
/* o tempo parado de quem pediu menos movimento */
const vivo=t=>parado()?.6:t;
/* amassa e volta: quanto achata, e quanto pula o que tá em cima */
const mole=()=>{const u=T-A.sac.t;return parado()||u>.8?[1,0]:[1-.3*A.sac.k*Math.exp(-5.5*u)*Math.cos(23*u),70*A.sac.k*Math.max(0,Math.sin(Math.PI*u/.42))*(u<.42?1:0)]};
/* onde o corpo ficou na tela, em px, pra saber se o dedo acertou */
const onde_=(x,y,r)=>{const m=c.getTransform(),k=1/A.dpr;return{x:(m.a*x+m.c*y+m.e)*k,y:(m.b*x+m.d*y+m.f)*k,r:r*m.a*k}};
const olhar=(t,l)=>{let i=0;while(i<l.length-1&&t>=l[i+1][0])i++;const[a,e]=l[i],p=l[Math.max(0,i-1)][1],u=parado()?1:quica(t-a,26,.6);return RISCO[e].map((v,j)=>i?[lerp(RISCO[p][j][0],v[0],u),lerp(RISCO[p][j][1],v[1],u)]:v)};
function volta_(r,br,fg,t,k=1){const n=90,p=[];for(let i=0;i<n;i++){const a=i/n*TAU-Math.PI/2,C=Math.cos(a),Z=Math.sin(a),R=r*k*(1+br*(.04*Math.sin(3*a+1.3)+.034*Math.sin(5*a+4)+.02*Math.sin(8*a+2)));let x=C*R,y=Z*R;
    if(fg>.01&&Z<.35){const w=passa(-.35,.95,-Z),l=.2+.5*Math.max(0,Math.sin(C*5.2+t*3.4))*(.65+.35*Math.sin(t*8+C*4))+.3*Math.max(0,Math.sin(C*9-t*5.3))+.16*Math.max(0,Math.sin(C*15+t*9));y-=fg*r*k*w*l*.95;x*=1-.16*fg*w}p.push([x,y])}
  c.beginPath();const z=p[n-1];c.moveTo((z[0]+p[0][0])/2,(z[1]+p[0][1])/2);for(let i=0;i<n;i++){const a=p[i],b=p[(i+1)%n];c.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2)}c.closePath()}
const rabisco=(E,e,sep,cor,fundo)=>{c.lineCap=c.lineJoin='round';const w=e*.27;for(const l of[0,1]){const L=l?1:-1,p=E.map(q=>[L*(sep+q[0]*e),q[1]*e]);if(fundo)traco(p,w*2.5,fundo,e*.07,60+l*5);traco(p,w,cor,e*.075,60+l*5);traco(p.map((q,i)=>[q[0]*1.04+e*.06*L,q[1]+e*(.17*Math.sin(i*.16+.5)-.02)]),w*.5,cor,e*.1,80+l*5)}};
/* a pessoa: bolinha preta com uma brasa dentro. g é o tanto de brasa */
function gente_(o){const t=vivo(o.t),r=o.r,[am,pl]=mole(),sq=(o.sq??1)*am*(1+.012*Math.sin(t*2.6+1)),sx=1/Math.sqrt(Math.max(.3,sq))**1.7,x=o.x,y=o.y-(o.alt||0)-r*sq,g=o.g||0,vela=g*(.86+.14*Math.sin(t*1.8));
  if(!o.sem&&(o.alt||0)<160)caixa(x-r*sx*.8*(1-(o.alt||0)/260),o.y-7,r*sx*1.6*(1-(o.alt||0)/260),16,8,'rgba(18,21,28,.22)');if(g>.02)luz(x,y,r*2.3,'255,96,40',.5*vela);
  if(o.mala)mochila(x-r*.62,o.y-(o.alt||0)-r*.2,r/260);
  c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(sx,sq);volta_(r,.42,0,t);c.fillStyle='#14161D';c.fill();c.save();c.clip();
  if(g>.005){const q=c.createRadialGradient(0,r*.1,0,0,r*.1,r*1.1);q.addColorStop(0,`rgba(255,150,60,${.55*vela})`);q.addColorStop(1,`rgba(255,75,31,${.18*vela})`);c.fillStyle=q;c.fillRect(-r*1.4,-r*2.4,r*2.8,r*3.8);c.lineJoin='round';const e=lerp(.985,.84,g);PLACAS.forEach(p=>{c.beginPath();p.g.forEach((w,k)=>{const X=(p.c[0]+(w[0]-p.c[0])*e)*r,Y=(p.c[1]+(w[1]-p.c[1])*e)*r;k?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();c.fillStyle=c.strokeStyle='#14161D';c.fill();c.lineWidth=r*.05;c.stroke()})}
  if(o.roupa){c.fillStyle=TEAL;c.beginPath();c.moveTo(-r*1.2,r*.34);c.quadraticCurveTo(0,r*.5,r*1.2,r*.34);c.lineTo(r*1.2,r*1.3);c.lineTo(-r*1.2,r*1.3);c.fill();c.fillStyle=CREME;c.fillRect(-r*1.2,r*.64,r*2.4,r*.1)}
  c.lineWidth=r*.12;c.strokeStyle=o.brilho||'rgba(255,190,140,.42)';c.beginPath();c.arc(0,0,r*1.01,-2.5,-.9);c.stroke();c.restore();c.restore();
  if(o.sapato)for(const l of[-1,1])tenis(x+l*r*.5,o.y-(o.alt||0)+4,r*.86,l*Math.sin((o.passo||0)*8)*.25,l);
  c.save();c.translate(x+(o.fx||0)*r*.36,y+(o.fy||0)*r*.36*sq);c.rotate(o.rot||0);rabisco(olhar(o.t,o.olho),r*.19,r*.33,CREME,'#14161D');c.restore();if(o.topo)o.topo(x,y-r*sq-pl,r);A.eu=onde_(x,y,r)}
/* ela: o mesmo corpo do app */
function ela_(o){const t=vivo(o.t),fl=o.fala&&!parado()?.5+.5*Math.sin(o.t*21):0,r=o.r*(o.cresce??1);if(r<2)return;const sq=(o.sq??1)*(1+.012*Math.sin(t*3.1))*(1-.09*fl),sx=1/Math.sqrt(sq)**1.7,x=o.x,y=o.y-(o.alt||0)-r*sq,fg=(o.fogo||0)+.3*fl;
  if(!o.sem&&(o.alt||0)<160)caixa(x-r*sx*.8*(1-(o.alt||0)/260),o.y-7,r*sx*1.6*(1-(o.alt||0)/260),16,8,'rgba(18,21,28,.2)');luz(x,y,r*2.1,'255,96,40',.32+.2*fg);
  c.save();c.translate(x,y);c.scale(sx,sq);volta_(r,0,fg,t);c.fillStyle=FOGO;c.fill();if(fg>.05){c.save();c.clip();c.translate(0,r*.22);c.globalAlpha*=clamp(fg);volta_(r,0,fg,t,.72);c.fillStyle='#FF7A33';c.fill();c.restore()}c.restore();
  c.save();c.translate(x+(o.fx||0)*r*.36,y+((o.fy||0)-.1*fl)*r*.36);rabisco(olhar(o.t,o.olho),r*.185,r*.33,TINTA);c.restore();A.ela=onde_(x,y,r)}

/* ---------- coisas ---------- */
function mochila(x,y,s,q=0){em(x,y,s,0,()=>{c.lineWidth=22;c.lineCap='round';c.strokeStyle=ESCURO;c.beginPath();c.arc(0,-300,46,Math.PI,0);c.stroke();caixa(-140,-306,280,306,[110,110,44,44],VINHO);caixa(-106,-150,212,122,26,'#6E2C40');caixa(-90,-226-14*q,180,16+28*q,9,TINTA)},1/(1+.05*q),1+.05*q)}
function relogio_(x,y,s,h,m,o={}){const t=vivo(o.t||0);em(x,y,s,o.toca?Math.sin(t*46+(o.i||0)*2)*.07:0,()=>{c.lineCap='round';c.lineWidth=17;c.strokeStyle=TINTA;for(const l of[-1,1]){c.beginPath();c.moveTo(l*40,60);c.lineTo(l*62,94);c.stroke();em(l*50,-78,1,l*.55,()=>{c.fillStyle=OURO;c.beginPath();c.arc(0,8,34,Math.PI,0);c.closePath();c.fill()})}
  caixa(-6,-112,12,34,6,TINTA);bola(0,0,90,o.cor||TEAL);bola(0,0,71,CREME);c.strokeStyle='#C9B8AA';c.lineWidth=6;for(let i=0;i<12;i++){const a=i*TAU/12;c.beginPath();c.moveTo(Math.cos(a)*61,Math.sin(a)*61);c.lineTo(Math.cos(a)*(i%3?55:49),Math.sin(a)*(i%3?55:49));c.stroke()}
  c.strokeStyle=TINTA;const a=(h%12+m/60)*TAU/12-Math.PI/2,b=m/60*TAU-Math.PI/2;c.lineWidth=13;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a)*32,Math.sin(a)*32);c.stroke();c.lineWidth=9;c.strokeStyle=FOGO;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(b)*49,Math.sin(b)*49);c.stroke();bola(0,0,9,TINTA)});
  if(o.toca){c.lineCap='round';c.lineWidth=9*s;c.strokeStyle=OURO;for(const l of[-1,1])for(let i=0;i<2;i++){const R=(124+i*24+7*Math.sin(t*20+i))*s;c.beginPath();c.arc(x,y,R,l>0?-.75:Math.PI-.05,l>0?.05:Math.PI+.75);c.stroke()}}}
function tenis(x,y,w,rot=0,sx=1){const k=w/400;c.save();c.translate(x,y);c.rotate(rot);c.scale(k*sx,k);c.translate(-200,-226);c.lineCap=c.lineJoin='round';c.save();c.translate(150,58);c.rotate(-.16);caixa(-26,-46,60,70,[18,22,4,4],'#8F1D06');c.restore();
  c.beginPath();c.moveTo(20,196);c.quadraticCurveTo(8,120,16,62);c.quadraticCurveTo(20,40,40,46);c.quadraticCurveTo(74,84,122,58);c.quadraticCurveTo(136,48,152,54);c.lineTo(176,64);c.quadraticCurveTo(236,116,312,126);c.quadraticCurveTo(384,138,388,196);c.closePath();c.fillStyle='#E0401A';c.fill();c.save();c.clip();c.fillStyle='#FF8A62';c.beginPath();c.ellipse(388,206,92,82,0,0,7);c.fill();c.strokeStyle=CREME;c.lineWidth=17;c.beginPath();c.moveTo(96,206);c.quadraticCurveTo(178,196,216,120);c.stroke();c.beginPath();c.moveTo(136,212);c.quadraticCurveTo(214,200,252,130);c.stroke();c.restore();
  caixa(4,186,394,34,[10,16,20,16],'#FFFFFF');caixa(4,210,394,16,[4,4,12,10],TINTA);c.strokeStyle=CREME;c.lineWidth=11;for(let i=0;i<4;i++){const a=164+i*31,b=66+i*17;c.beginPath();c.moveTo(a-12,b+15);c.lineTo(a+15,b-9);c.stroke()}c.restore()}
const roda=(x,y,r,g)=>{bola(x,y,r,TINTA);bola(x,y,r*.52,'#C9CED6');c.strokeStyle='#8F98A6';c.lineWidth=r*.12;for(let i=0;i<3;i++){const a=g+i*Math.PI/3;c.beginPath();c.moveTo(x-Math.cos(a)*r*.46,y-Math.sin(a)*r*.46);c.lineTo(x+Math.cos(a)*r*.46,y+Math.sin(a)*r*.46);c.stroke()}bola(x,y,r*.13,TINTA)};
const fecho=(x,y,s,e,sd)=>{c.lineCap=c.lineJoin='round';for(const l of[-1,1])traco(RISCO[e].map(q=>[x+l*(s*1.75+q[0]*s),y+q[1]*s]),5,TINTA,s*.07,sd+l*5)};
/* dentro: quem entrou no ônibus aparece na janela vaga */
function onibus(x,y,t,o={}){const g=x/56;em(x,y+(o.liga&&!parado()?3*Math.sin(t*31):0),1,0,()=>{caixa(-470,-10,950,24,12,'rgba(18,21,28,.28)');caixa(-460,-424,920,388,54,TEAL);caixa(-452,-434,904,36,18,TEAL2);caixa(-460,-154,920,42,0,CREME);
  for(let i=0;i<5;i++){const X=-424+i*146;c.save();c.beginPath();c.roundRect(X,-372,130,182,18);c.clip();c.fillStyle='#BFE0E6';c.fillRect(X,-372,130,182);if(i===o.vaga)o.dentro&&o.dentro(X+65);else{c.fillStyle=PELE[i%6];c.beginPath();c.ellipse(X+65,-214,54,58,0,0,7);c.fill();fecho(X+72,-226,11,i%2?'dorme':'leve',i*3)}c.restore()}
  caixa(318,-372,112,322,14,TEAL2);caixa(330,-356,40,226,8,'#BFE0E6');caixa(378,-356,40,226,8,'#BFE0E6');caixa(-210,-492,420,72,16,TINTA);letra('CENTRO',50,OURO,0,-456);bola(450,-98,16,'#FFE9A8');roda(-270,-34,58,g);roda(226,-34,58,g)})}
function carro(x,y,t,o={}){const vid=()=>{c.beginPath();c.moveTo(-176,-146);c.quadraticCurveTo(-156,-296,-84,-300);c.lineTo(66,-300);c.quadraticCurveTo(134,-296,190,-146);c.closePath()},g=x/46;em(x,y+(parado()?0:2.5*Math.sin(t*33)),1.15,0,()=>{caixa(-290,-8,580,22,11,'rgba(18,21,28,.28)');vid();c.fillStyle='#BFE0E6';c.fill();if(o.dentro){c.save();vid();c.clip();o.dentro();c.restore()}vid();c.lineWidth=22;c.lineJoin='round';c.strokeStyle=VINHO;c.stroke();caixa(-290,-158,580,132,48,VINHO);caixa(-290,-104,580,18,0,'rgba(255,255,255,.2)');caixa(262,-128,30,34,12,'#FFE9A8');roda(-164,-34,50,g);roda(166,-34,50,g)})}
const preco=(x,y,s,rot,txt)=>em(x,y,s,rot,()=>{const w=440;poli([[-w/2-70,8],[-w/2,-86],[w/2,-86],[w/2,102],[-w/2,102]],'rgba(18,21,28,.28)');poli([[-w/2-70,0],[-w/2,-94],[w/2,-94],[w/2,94],[-w/2,94]],FOGO);bola(-w/2-22,0,15,CREME);letra(txt,120,TINTA,8,0)});
const estouro=(x,y,d,R,cor)=>{if(d<0||d>.45||parado())return;const u=saida(d/.45);c.lineCap='round';c.strokeStyle=cor;c.lineWidth=15*(1-u);for(let i=0;i<12;i++){const g=i/12*TAU+.2,a=R*(1+.25*u),b=R*(1.18+.7*u);c.beginPath();c.moveTo(x+Math.cos(g)*a,y+Math.sin(g)*a);c.lineTo(x+Math.cos(g)*b,y+Math.sin(g)*b);c.stroke()}};

/* ---------- ela de brasa a chama, o corpo grande da abertura do app. br: 1 é brasa. frio: 1 é carvão ---------- */
function brasa_(o){
  const t=vivo(o.t),br=clamp(o.br||0),fr=clamp(o.frio||0),fg=Math.max(0,o.fogo||0),pulsa=.5+.5*Math.sin(t*1.7),[am]=o.duro?[1]:mole(),sq=(1-(o.sq||0))*am,r=o.r*(1+Math.sin(t*1.5)*.014),sx=1/Math.sqrt(sq)**1.7,x=o.x,y=o.y;
  const hl=Math.max(o.halo||0,br*(1-fr)*(.55+.35*pulsa),fg*.8);if(hl>.01)luz(x,y,r*lerp(1.8,2.4,br),'255,96,40',.55*hl);
  c.save();c.translate(x,y);c.rotate(o.rot||0);c.scale(sx,sq);volta_(r,br,fg,t);c.fillStyle=rgb(mix(mix(LARANJA,[150,36,10],br),[92,88,88],fr));c.fill();c.save();c.clip();
  if(br>.01){const q=br*(1-fr),g=c.createRadialGradient(0,r*.08,0,0,r*.08,r*1.15);g.addColorStop(0,`rgba(255,206,120,${q})`);g.addColorStop(.34+.08*pulsa,`rgba(255,122,44,${q})`);g.addColorStop(.72+.1*pulsa,`rgba(255,75,31,${q})`);g.addColorStop(1,`rgba(170,40,10,${q})`);c.fillStyle=g;c.fillRect(-r*1.3,-r*2.4,r*2.6,r*3.8);
    c.lineJoin='round';PLACAS.forEach((p,i)=>{const gr=passa(p.o*.45,p.o*.45+.55,br);if(gr<.02)return;const qt=(.5+.5*Math.sin(t*.9+i*2.1))*.55*(1-fr)+fg*.5,e=.8*gr;c.beginPath();p.g.forEach((v,k)=>{const X=(p.c[0]+(v[0]-p.c[0])*e)*r,Y=(p.c[1]+(v[1]-p.c[1])*e)*r;k?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();const cor=rgb(mix(mix([44,20,16],[196,52,16],clamp(qt)),[58,56,58],fr));c.fillStyle=cor;c.fill();c.lineWidth=r*.07*gr;c.strokeStyle=cor;c.stroke()})}
  if(fg>.05&&br<.9){c.save();c.translate(0,r*.22);c.globalAlpha*=clamp(fg)*(1-br);volta_(r,0,fg,t,.72);c.fillStyle='#FF7A33';c.fill();c.restore()}
  c.restore();c.restore();
  const cor=rgb(mix(mix([18,21,28],[255,232,196],passa(.42,.58,br)),[232,228,224],fr)),fundo=br>.4?rgb(mix([40,16,12],[48,46,48],fr),passa(.4,.6,br)*.9):null;
  c.save();c.translate(x+(o.fx||0)*r*.34,y+(o.fy||0)*r*.34*sq);c.rotate(o.rot||0);rabisco(olhar(o.t,o.olho),r*.185*(o.fs||1),r*.33*lerp(1,o.fs||1,.5),cor,fundo);c.restore();A.ela=onde_(x,y,r)
}

/* ---------- o prédio, só a parede: o céu é do mundo. o zero é o chão. so é a luz, 0 noite e 1 dia. dentro() desenha quem dorme ---------- */
const HORA_=[0,.25,.5,.74,.87,1],ceu=(k,so)=>{const s=clamp(so);let i=0;while(i<4&&s>HORA_[i+1])i++;return mix(CEU[i][k],CEU[i+1][k],(s-HORA_[i])/(HORA_[i+1]-HORA_[i]))};
const ALTO=290;
function fachada_(o){
  const so=clamp(o.sol),t=vivo(o.t),j=clamp(o.jan),C=k=>ceu(k,so);
  c.save();c.translate(-200,-62-ALTO);
  c.fillStyle=rgb(C('w'));c.fillRect(24,66,352,ALTO-4);c.fillStyle='rgba(0,0,0,.15)';c.fillRect(24,74,352,7);c.fillRect(24,81,12,ALTO-19);
  const ant=rgb(C('t'));for(const[a,b,d]of[[62,62,62],[45,54,70],[52,57,67]]){c.lineWidth=3;c.lineCap='round';c.strokeStyle=ant;c.beginPath();a===62?(c.moveTo(62,62),c.lineTo(62,38)):(c.moveTo(b,a),c.lineTo(d,a));c.stroke()}caixa(14,62,372,13,3,ant);
  caixa(160,62+ALTO-92,80,92,[40,40,0,0],rgb(C('t')));caixa(168,62+ALTO-84,64,84,[32,32,0,0],rgb(C('e')));bola(221,62+ALTO-36,4,rgb(C('l')));
  const quadro_=f=>{c.save();c.beginPath();c.roundRect(0,0,128,104,9);c.clip();f();c.restore()};
  c.save();c.translate(52,90);caixa(0,0,128,104,9,rgb(mix(C('e'),C('l'),Math.max(j,.0))));quadro_(()=>{caixa(18,64,92,40,18,`rgba(255,255,255,${.8*(1-j)})`);if(o.dentro)o.dentro();
    if(j<.98){const y=lerp(84,132,j)+Math.sin(t*1.5)*1.2;c.fillStyle=rgb(C('m'));c.beginPath();c.moveTo(-4,y+6);c.quadraticCurveTo(30,y-12,66,y-1);c.quadraticCurveTo(98,y+9,134,y-6);c.lineTo(134,140);c.lineTo(-4,140);c.fill();
      if(o.dentro)for(let i=0;i<3;i++){const w=(t*.22+i/3)%1,z=4.5+w*5,x=84+w*9,Y=40-w*30;c.lineWidth=3;c.lineJoin=c.lineCap='round';c.strokeStyle=rgb(C('q'),Math.sin(Math.PI*w)*(1-j));c.beginPath();c.moveTo(x-z,Y-z);c.lineTo(x+z,Y-z);c.lineTo(x-z,Y+z);c.lineTo(x+z,Y+z);c.stroke()}}});c.restore();
  c.save();c.translate(220,90);caixa(0,0,128,104,9,rgb(C('l')));quadro_(()=>{const k=parado()?1:quica(o.t-(o.troca??-9),15,.5);c.translate(64,104);c.scale(k,k);c.translate(-64,-104);MOT[o.motivo](t)});c.restore();
  for(const[x,a_,cc]of[[52,lerp(.7,1,j),'#C8463C'],[220,1,'#126A73']]){c.save();c.translate(x,90);quadro_(()=>{c.fillStyle=cc;const a=lerp(44,23,a_),b=lerp(42,21,a_),d=lerp(38,7,a_);for(const s_ of[0,1]){const X=v=>s_?128-v:v;c.beginPath();c.moveTo(X(0),0);c.lineTo(X(a),0);c.quadraticCurveTo(X(b),56,X(d),104);c.lineTo(X(0),104);c.fill()}});
    c.lineWidth=6;c.strokeStyle=rgb(C('q'));c.beginPath();c.roundRect(0,0,128,104,9);c.stroke();caixa(-8,102,144,10,3,rgb(C('q')));c.fillStyle='rgba(0,0,0,.16)';c.fillRect(-4,112,136,4);c.restore()}
  c.restore()
}

/* ---------- coisas novas, só desta página, no mesmo traço ---------- */
const mostrador=(x,y,r,h,m)=>{bola(x,y,r,CREME);c.lineCap='round';c.strokeStyle='#C9B8AA';c.lineWidth=r*.08;for(let i=0;i<12;i++){const a=i*TAU/12;c.beginPath();c.moveTo(x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86);c.lineTo(x+Math.cos(a)*r*(i%3?.77:.68),y+Math.sin(a)*r*(i%3?.77:.68));c.stroke()}
  const p=(a,l,w,cor)=>{c.lineWidth=w;c.strokeStyle=cor;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke()};p((h%12+m/60)*TAU/12-Math.PI/2,r*.45,r*.18,TINTA);p(m/60*TAU-Math.PI/2,r*.7,r*.12,FOGO);bola(x,y,r*.12,TINTA)};
/* o relógio de ponto. a é o tanto que o cartão entrou */
const cartao=(x,y,s,rot,carimbo,k=1)=>em(x,y,s,rot,()=>{caixa(-92,-6,184,262,14,'rgba(18,21,28,.22)');caixa(-92,-14,184,262,14,CREME);caixa(-92,-14,184,44,[14,14,0,0],TEAL2);letra('PONTO',26,CREME,0,8);for(let i=0;i<4;i++)caixa(-70,54+i*46,140,8,4,'#E3CDBE');
  if(carimbo&&k>.01)em(0,104,k,-.1,()=>{c.lineWidth=8;c.strokeStyle='#C42F0C';c.beginPath();c.roundRect(-78,-40,156,80,14);c.stroke();letra(carimbo,58,'#C42F0C',0,0)})});
function maquina(x,sq=0){em(x,0,1,0,()=>{caixa(-34,-190,68,190,8,ESCURO);caixa(-110,-22,220,26,12,ESCURO)});em(x,-190,1,0,()=>{caixa(-190,-392,380,392,54,TEAL2);caixa(-190,-392,380,60,[54,54,0,0],TEAL);mostrador(0,-218,112,7,58);caixa(-128,-62,256,30,15,TINTA)},1+sq*.08,1-sq*.1)}
/* a pilha: n peças, torta de propósito */
const LOUCA=Array.from({length:15},(_,i)=>({w:[210,196,204,120,188,176,182,96,170,160,150,112,140,90,120][i],h:[26,24,24,58,22,24,22,64,22,22,22,54,20,60,20][i],cor:[CREME,'#BFE6EA',CREME,FOGO,OURO,CREME,'#BFE6EA',CREME,CREME,'#FFC67A',CREME,TEAL,'#BFE6EA',OURO,CREME][i],x:ac(71,i)*16}));
const peca_=(p,X_,y)=>{if(p.h>40){caixa(X_-p.w/2,y-p.h,p.w,p.h,[8,8,24,24],p.cor);c.lineWidth=11;c.strokeStyle=p.cor;c.beginPath();c.arc(X_+p.w/2+2,y-p.h*.55,15,-1.5,1.5);c.stroke()}else{caixa(X_-p.w/2,y-p.h,p.w,p.h*.6,p.h*.3,p.cor);caixa(X_-p.w*.32,y-p.h*.5,p.w*.64,p.h*.5,5,p.cor);caixa(X_-p.w*.36,y-p.h*.42,p.w*.72,5,2,'rgba(18,21,28,.14)')}};
/* devolve a altura de quem ficou */
function pilha(x,t,sai){let h=0,alto=0;LOUCA.forEach((p,i)=>{const w=sai(i),b=Math.sin(t*1.7+i*.12)*i*.9*(parado()?0:1),X_=x+p.x+b;if(w<=0){peca_(p,X_,-h);alto=h+p.h}else if(w<1){const px=X_+(i%2?1:-.55)*760*w,py=-h-p.h/2-(520*w-240*w*w),l=longe(px,py,64);if(l>0){c.save();c.globalAlpha*=l;em(px,py,1,(i%2?1:-1)*w*4.2,()=>peca_(p,0,p.h/2));c.restore()}}h+=p.h});return alto}
const nuvem=(x,y,s,cor)=>em(x,y,s,0,()=>{c.fillStyle=cor;c.beginPath();for(const[a,b,r]of[[-128,-52,52],[-52,-96,80],[52,-84,70],[130,-46,46]]){c.moveTo(a+r,b);c.arc(a,b,r,0,TAU)}c.roundRect(-180,-54,356,54,27);c.fill()});
const copo=(x,y,s,rot,suja)=>em(x,y,s,rot,()=>{poli([[-62,-150],[62,-150],[48,0],[-48,0]],'rgba(231,248,250,.95)');poli([[-57,-96],[57,-96],[48,0],[-48,0]],'#8CD0DA');caixa(-36,-134,12,112,6,'#FFFFFF');if(suja>.02){c.globalAlpha*=suja;bola(26,-62,17,'#9A5B34');bola(-6,-30,12,'#9A5B34');bola(14,-116,9,'#9A5B34')}});
function torneira(x,y,agua,t){em(x,y,1,0,()=>{if(agua>.02){caixa(52,-168,34,168*agua,12,'#BFE6EA');if(!parado())for(let i=0;i<5;i++){const u=(t*1.6+i*.2)%1;bola(69+ac(81,i)*50*u,-14-60*Math.sin(u*Math.PI)*agua,7*(1-u)+2,'#E7F8FA')}}
  c.lineCap='round';c.lineWidth=40;c.strokeStyle='#C9CED6';c.beginPath();c.moveTo(-60,0);c.lineTo(-60,-190);c.quadraticCurveTo(-60,-262,8,-262);c.quadraticCurveTo(69,-262,69,-196);c.stroke();caixa(-104,-20,88,30,10,'#8F98A6');em(-60,-262,1,agua*1.3,()=>{caixa(-10,-46,20,46,8,'#8F98A6');caixa(-48,-64,96,24,12,FOGO)})})}
/* a planilha chata */
function planilha(x,y,s,rot,o={}){em(x,y,s,rot,()=>{caixa(-232,-428,480,440,22,'rgba(18,21,28,.2)');caixa(-240,-440,480,440,22,'#FFFFFF');caixa(-240,-440,480,58,[22,22,0,0],o.cor||'#8F98A6');for(let l=0;l<7;l++)for(let k=0;k<4;k++){const cheia=o.cheia!==undefined&&l*4+k<o.cheia;caixa(-222+k*114,-366+l*51,104,38,6,cheia?FOGO:(l+k)%3?'#E9EBEE':'#D5D9DF')}})}
const notaM=(x,y,s,rot,cor)=>em(x,y,s,rot,()=>{c.fillStyle=cor;c.beginPath();c.ellipse(-16,0,24,18,-.4,0,7);c.fill();caixa(1,-92,11,94,5,cor);c.beginPath();c.moveTo(6,-92);c.quadraticCurveTo(48,-76,42,-34);c.quadraticCurveTo(34,-58,6,-60);c.fill()});
const microfone=(x,y,s,rot)=>em(x,y,s,rot,()=>{caixa(-17,20,34,150,14,TINTA);bola(0,0,46,'#8F98A6');c.lineWidth=5;c.strokeStyle='#5B616E';for(let i=-2;i<3;i++){c.beginPath();c.moveTo(-42,i*17);c.lineTo(42,i*17);c.stroke()}caixa(-30,30,60,22,8,FOGO)});
