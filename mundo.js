/* o mundo: um só, sem fim. morros em camadas, sol, estrada e a hora pintada no chão. quem anda é a rolagem */
const COR_=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const PAL=Object.fromEntries(Object.entries({
 /*        céu em cima, embaixo, sol, morro longe, meio, perto, chão, hora, bola */
 breu:   ['#12151C','#12151C','#12151C','#12151C','#12151C','#12151C','#12151C','#12151C','#12151C'],
 roxo:   ['#35254F','#5A3A72','#74508E','#523469','#472C5D','#3C2450','#2A1A3D','#55396F','#FF8A5C'],
 aurora: ['#2F2050','#B9586A','#FFD6AA','#8E4668','#77395E','#612E53','#46203F','#8A4568','#FF8A5C'],
 dia:    ['#4FB9E3','#FFF1D6','#FFF6BE','#BFE4E2','#A3D8DC','#86C9D3','#F3CDA5','#C98F57','#FF7F50'],
 rua:    ['#BFE3E4','#E6F3EC','#FAFEF8','#AFDADC','#98CCD1','#81BCC3','#93ABB3','#64808A','#FF8A5C'],
 ouro:   ['#F2B33D','#F9D17C','#FFE9B4','#EFA932','#E59A28','#D88B20','#C2741A','#8F500C','#C9401A'],
 rubro:  ['#A92B2B','#B4362F','#BE433A','#9C2529','#8F2126','#821D24','#6B1720','#A5393A','#FF8A5C'],
 chuva:  ['#2B303B','#4A515E','#565E6C','#414854','#383E4A','#30353F','#23272F','#4E5664','#6B7482'],
 abre:   ['#8ECEE2','#FFF3D6','#FFFCEE','#CDE8D8','#B3DCCB','#99CFBD','#F0D2A8','#C08E56','#FF7F50'],
 pia:    ['#12707A','#167A84','#1F8993','#11696F','#0E5F68','#0C545C','#093F46','#1D747E','#F2B33D'],
 cinza:  ['#C9CED6','#E1E4EA','#F3F5F8','#BCC3CD','#AEB6C2','#A0A9B7','#8993A2','#5F6A79','#7F8998'],
 festa:  ['#FF8A5C','#FFC08A','#FFE2B8','#FB7E50','#EF6E40','#E05D30','#BE431C','#862A0C','#8A3B52'],
 tarde:  ['#FFE3CB','#FFD3AE','#FFF6EB','#FFCBA0','#FABB8A','#F3AA74','#EC985C','#B3622B','#FF6B3D'],
 vinho:  ['#7C3249','#A8495C','#C26A6E','#6C2A42','#5F243A','#521E33','#3E1527','#7E3A54','#FF8A5C'],
 noite:  ['#1D1430','#4A2C5C','#FFE9C4','#3E2654','#342048','#2A193C','#1A1029','#4A3064','#FF8A5C']
}).map(([k,v])=>[k,{k,claro:['dia','rua','ouro','abre','cinza','festa','tarde'].includes(k),estrela:['aurora','noite','roxo'].includes(k),...Object.fromEntries(['a','b','s','m1','m2','m3','ch','n','bola'].map((n,i)=>[n,COR_(v[i])]))}]));

/* tudo que o mundo sabe agora. x zero é o meio da cena, y zero é o chão */
const M={dpr:1,W:1,H:1,HL:1,z:1,cx:0,chao:0,larga:false,cam:0,fundo:0,x0:0,x1:0,y0:0,y1:0,alto:560,meia:330,ob:[[-9,'dorme']],oe:[[-9,'dorme']],par:[],pal:[],imp:[],sac:{t:-9,k:0},sEu:{t:-9,k:0},sEla:{t:-9,k:0},tre:{t:-9,k:0},rosto:{},hora:'5:58',sol:0,dia:0,cor:PAL.breu,vem:null};
A=M;

/* ---------- movimento e reação ---------- */
const mod=(a,b)=>((a%b)+b)%b,L_=(a,b,q)=>clamp((q-a)/(b-a)),S_=(a,b,q)=>passa(a,b,q);
const olho=(q,e)=>{if(M[q].at(-1)[1]!==e)M[q]=[M[q].at(-1),[T,e]]},pisca=(q,e,d=.55)=>{const v=M[q].at(-1)[1];if(v===e)return;M[q]=[[T-1,v],[T,e],[T+d,v]]};
const sacode=(q,k=1)=>{M[q]={t:T,k}},bate=(k=1)=>{M.tre={t:T,k}},pancada=(x,f)=>{if(!parado())M.imp=[...M.imp.filter(i=>T-i.t<1.7),{t:T,x:x+M.cam,f}]};
let mira=null;
/* o rosto vira pro dedo. sem dedo, olha pra onde a cena manda */
const vira=(q,o,dx=0,dy=0)=>{const f=M.rosto[q]||(M.rosto[q]=[dx,dy]);let x=dx,y=dy;if(mira&&o&&T-mira.t<2){x=clamp((mira.x-o.x)/190,-1,1);y=clamp((mira.y-o.y)/190,-1,1)}const k=parado()?1:.13;f[0]=lerp(f[0],x,k);f[1]=lerp(f[1],y,k);return f};
/* nada passa por cima do que se lê */
const longe=(x,y,r=0)=>{const q=M.tx;if(!q)return 1;return clamp((Math.max(q.x0-x,x-q.x1,q.y0-y,y-q.y1)-r)*M.z/26)};
let nPow=0;
const pow=(txt,x,y,o={})=>M.pal.push({txt,x:x+M.cam,y,t:T,s:o.s||.8,r:o.r??(nPow++%2?.09:-.09),cor:o.cor||CREME,d:o.d||1});
const po=(x,y,n,o={})=>{if(parado())return;const cs=[].concat(o.cor||CREME);for(let i=0;i<n&&M.par.length<160;i++){const an=(o.a??-Math.PI/2)+(Math.random()-.5)*2*(o.e??1.2),v=(o.v||700)*(.45+Math.random()*.75);M.par.push({x:x+M.cam+(Math.random()-.5)*(o.l||0),y,u:Math.cos(an)*v,v:Math.sin(an)*v,g:o.g??1900,r:(o.r||14)*(.6+Math.random()*.8),t:T+(o.em||0)*Math.random(),d:(o.d||.8)*(.7+Math.random()*.6),cor:cs[i%cs.length],f:o.f||'bola',w:(Math.random()-.5)*16})}};
const respinga=(x,y,n=16,v=640)=>po(x,y,n,{cor:[FOGO,PESSEGO,'#FF8A5C'],v,e:3.2,g:500,r:10,d:.8});
function soltas(){
  M.par=M.par.filter(p=>T-p.t<p.d);for(const p of M.par){const d=T-p.t;if(d<0)continue;const u=d/p.d,x=p.x-M.cam+p.u*d*(1-.35*u),y=p.y+p.v*d+.5*p.g*d*d,r=p.r,livre=longe(x,y,r*(p.f==='nota'?4:p.f==='fumo'?2.4:1));if(livre<=0)continue;c.save();c.globalAlpha*=livre*(p.f==='fumo'?.55*(1-u):Math.min(1,(1-u)*3));
    if(p.f==='fumo')bola(x,y,r*(1+2.2*u),p.cor);else if(p.f==='nota')notaM(x,y,r/26,Math.sin(d*3+p.w)*.3,p.cor);else bola(x,y,r*(1-.5*u),p.cor);c.restore()}
  M.pal=M.pal.filter(p=>T-p.t<p.d);for(const p of M.pal){const d=T-p.t,k=parado()?1:quica(d,17,.45),f=108;c.save();c.globalAlpha*=clamp((p.d-d)/.16);c.font=`800 ${f}px "Bricolage Grotesque","Arial Black",sans-serif`;c.letterSpacing='-3px';const m=c.measureText(p.txt).width*p.s/2+22;
    c.translate(clamp(p.x-M.cam,Math.max(-M.meia,M.x0)+m,Math.min(M.meia*1.2,M.x1)-m),p.y);c.rotate(p.r);c.scale(p.s*k,p.s*k);c.textAlign='center';c.lineJoin='round';c.lineWidth=26;c.strokeStyle=TINTA;c.strokeText(p.txt,0,f*.34);c.fillStyle=p.cor;c.fillText(p.txt,0,f*.34);c.letterSpacing='0px';c.textAlign='left';c.restore()}}

/* ---------- a paisagem ---------- */
/* pancada no chão: os morros ondulam */
const onda=x=>{let y=0;for(const i of M.imp){const d=T-i.t-Math.abs(x-(i.x-M.cam))/2300;if(d>0&&d<1.7)y-=46*i.f*Math.exp(-3*d)*Math.sin(17*d)}return y};
/* uma fila de morros que não acaba. as bolas pulam de topo em topo, no compasso */
function morros(k,p,R,h,cor,sd,pul){const t=vivo(T),off=M.fundo*k,B=Math.floor(t),u=t-B,xx=i=>i*p-off,yy=i=>{const x=xx(i);return-h*(.8+.2*ac(sd,i))+7*Math.sin(Math.PI*t*.6-i*.9)+onda(x)},a=Math.floor((M.x0-R+off)/p),b=Math.ceil((M.x1+R+off)/p);
  c.fillStyle=rgb(cor);c.beginPath();for(let i=a;i<=b;i++){const x=xx(i),y=yy(i);c.moveTo(x+R,y+R);c.arc(x,y+R,R,0,TAU);c.rect(x-R,y+R,2*R,1600)}c.fill();
  if(pul)for(let i=a-1;i<=b;i++){if(mod(i-B,2))continue;const f=L_(.3,1,u),r=22,x=lerp(xx(i),xx(i+1),f),y=lerp(yy(i),yy(i+1),f)-96*4*f*(1-f),sq=parado()?1:f>0?1+.2*Math.abs(Math.cos(Math.PI*f)):u<.2?1-.4*Math.exp(-15*u)*Math.cos(u*26):lerp(1,.74,passa(.2,.3,u)),l=longe(x,y-r,r);if(l<=0)continue;c.save();c.globalAlpha*=l;c.fillStyle=rgb(pul);c.beginPath();c.ellipse(x,y-r*sq+2,r/Math.sqrt(sq),r*sq,0,0,TAU);c.fill();c.restore()}}
function paisagem(p){const w=M.x1-M.x0;let g=c.createLinearGradient(0,M.y0,0,0);g.addColorStop(0,rgb(p.a));g.addColorStop(.3,rgb(mix(p.a,p.b,.12)));g.addColorStop(1,rgb(p.b));c.fillStyle=g;c.fillRect(M.x0,M.y0,w,-M.y0+2);if(p.k==='breu'){c.fillStyle=rgb(p.a);c.fillRect(M.x0,0,w,M.y1);return}
  if(p.estrela){const t=vivo(T);for(let i=0;i<46;i++){const x=lerp(M.x0,M.x1,(ac(11,i)+1)/2),y=lerp(M.y0,-250,(ac(12,i)+1)/2),l=longe(x,y);if(l<=0)continue;c.fillStyle=`rgba(255,244,236,${l*(.4+.35*Math.sin(t*.9+i*2))})`;c.beginPath();c.arc(x,y,(1.3+(i%3)*.6)/M.z,0,7);c.fill()}}
  /* o sol atravessa a cena enquanto o dia passa */
  const f=M.sol;bola(lerp(-M.meia*.8,M.meia*.92,f),-70-(M.alto-190)*Math.sin(Math.PI*clamp(f,0,1)),90,rgb(p.s));
  morros(.12,700,520,330,p.m1,31);morros(.3,390,262,218,p.m2,32,p.bola);morros(.55,560,400,108,p.m3,33);
  c.fillStyle=rgb(p.ch);c.fillRect(M.x0,0,w,M.y1);const cl=mix(p.ch,p.n,.45);for(let v=Math.floor((M.x0+M.fundo)/230)-1;v*230-M.fundo<M.x1;v++)caixa(v*230-M.fundo,30,104,10,5,rgb(cl));
  /* a hora, pintada na estrada */
  if(M.verHora>.01){const px=(M.H-(M.larga?0:M.faixa)-M.chao)/M.z,y=M.larga?44:34,h=px-y,fs=Math.min(h*1.12,M.larga?260:430);c.save();c.globalAlpha*=M.verHora;const larg=M.larga;letra(M.hora,fs,rgb(p.n),larg?(M.lado-M.cx)/M.z-fs*.03:0,y+h*.46,larg?'left':'center');c.restore()}}
/* a cor nova nasce da Faísca e cobre tudo, com um anel na frente */
const ABRE=.62;
function mundo(){paisagem(M.cor);const v=M.vem;if(!v)return;const u=(T-v.t)/ABRE;if(parado()||u>=1){M.cor=v.p;M.vem=null;paisagem(M.cor);return}const R=saida(u)*Math.hypot(Math.max(v.x-M.x0,M.x1-v.x),Math.max(v.y-M.y0,M.y1-v.y))+20;c.save();c.beginPath();c.arc(v.x,v.y,R,0,TAU);c.clip();paisagem(v.p);c.restore();c.lineWidth=70*(1-u);c.strokeStyle=rgb(v.p.k==='breu'?[43,48,59]:v.p.s,.8*(1-u));c.beginPath();c.arc(v.x,v.y,R,0,TAU);c.stroke()}
