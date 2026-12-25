/* a página: um site comum, com barra, blocos e rodapé. entre os blocos, a rolagem vira tempo. no fim, o dia recomeça */
const $=i=>document.getElementById(i),raiz=document.documentElement;
const cv=document.createElement('canvas');cv.id='mundo';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);c=cv.getContext('2d');raiz.classList.add('viva');
M.mot=0;M.acendeu=0;M.troca=-9;M.verHora=0;M.heroi={y:260,r:150};
for(const k of CAPS){k.el=$(k.id);k.palco=k.el.querySelector('.palco');k.falas=[...k.el.querySelectorAll('.fala')];k.titulo=k.el.querySelector('h1,h2');k.mao_=k.el.querySelector('.mao')}

/* ---------- som: nasce mudo. três botões fazem a mesma coisa: barra, celular da abertura e começo do dia ---------- */
let naTela=null,falou=null,vozT=0,vendo=null,livre=false;
const botoesSom=[...document.querySelectorAll('[data-som]')];
function ligaSom(v){somLigado=v;for(const b of botoesSom){b.setAttribute('aria-pressed',v);const t=b.querySelector('span');if(t)t.textContent=v?'Quero silêncio':'Quero te ouvir'}
  try{if(navigator.audioSession)navigator.audioSession.type=v?'playback':'auto'}catch(e){}clearTimeout(vozT);if(!v){calaV();return}soltaBico();audio();trazVoz()}
for(const b of botoesSom)b.addEventListener('click',()=>{ligaSom(!somLigado);if(!somLigado)return;if(b.matches('.nofone')){M.acendeu=T;X.acende();sacode('sEla',1);respinga(0,-M.heroi.y,30,800);vibra(16)}else X.toque();
  /* quem liga o som ouve ela na hora, em qualquer ponto da página */
  falou=naTela;const f=livre?falaDe(dono_,nDono):['sou'];vozT=setTimeout(()=>falaV(f.length?f:['sou']),420)});
const falaDe=(k,n)=>{const v=(TEXTOS[k.id][n]||{}).v||[];return Array.isArray(v[0])?v[tom]:v};
let dono_=CAPS[0],nDono=0;

/* ---------- medida ---------- */
const regua=u=>{const d=document.createElement('div');d.style.cssText=`position:fixed;visibility:hidden;top:0;width:1px;height:100${u}`;document.body.append(d);const h=d.offsetHeight||innerHeight;d.remove();return h};
let VT=1,FIM=1,D_=1400,NV=3,BL=[],PR=[];
function mede(){
  M.W=raiz.clientWidth;M.H=regua('svh');M.HL=Math.max(regua('lvh'),innerHeight);M.larga=M.W>=640&&M.W/M.H>=1.1;M.dpr=Math.min(devicePixelRatio||1,M.W>1000?1.5:2);
  M.topo=$('topo').offsetHeight;M.faixa=CAP.inicio.palco.offsetHeight?M.H-CAP.inicio.palco.offsetHeight:66;M.lado=parseFloat(getComputedStyle(CAP.abas.falas[0]).left);
  const base=el=>{const p=[...el.children].filter(x=>!x.matches('.mao,.ouve,.ouvir')).at(-1);return p.offsetTop+p.offsetHeight+el.offsetTop};
  M.pe=M.larga?90:Math.max(...CAPS.filter(k=>!k.mao&&!k.semHora).flatMap(k=>k.falas.map(base)));
  M.gy=M.H*(M.larga?.8:M.H<640?.79:.815);const pw=M.larga?M.W*.54:M.W;M.cx=M.larga?Math.min(M.W*.71,M.W/2+360):M.W/2;M.z=clamp(Math.min(pw/664,(M.gy-M.pe-8)/566),.2,1.35);M.meia=pw/2/M.z;M.alto=Math.min(620,(M.gy-M.pe)/M.z);
  for(const k of CAPS){const t=k.mao_&&!M.larga?k.mao_.offsetTop:0;k.gy=t?Math.min(M.gy,t-(M.H<640?12:26)):M.gy;k.maoBaixa=!!k.mao_&&k.mao_.getBoundingClientRect().bottom>M.gy+6}
  CAP.laco.gy=CAP.fim.gy;
  /* o celular da abertura, com ela dentro. no celular de verdade ele passa por trás do botão. sem espaço, fica só ela */
  {const h=CAP.inicio,g=h.gy,st=raiz.style,bt=54,t=M.larga?M.topo+22:base(h.falas[0])+14,b=M.larga?M.H-M.faixa-14:h.mao_.offsetTop-12,vis=b-t;let cy,r;for(const v of['--fx','--fy','--fw','--fb'])st.removeProperty(v);M.fone=null;
    if(vis>=(M.larga?300:205)){const fw=M.larga?Math.min(vis/2.02,pw*.5,370):Math.min(M.W*.7,300),fh=fw*2.02,pe=M.larga?t+vis/2+fh/2:t+fh,alto=M.larga?pe-fh:t,hora=M.larga||vis>=300,cima=alto+(hora?fw*.44:fw*.17),baixo=(M.larga?pe-fw*.045-20:b)-bt,lb=M.larga?fw-56:Math.max(226,fw-44);
      r=Math.min(fw*.33,(baixo-cima-14)/2.25);cy=(cima+baixo)/2;M.fone={w:fw/M.z,h:fh/M.z,y:(g-pe)/M.z,hora};st.setProperty('--fx',M.cx-lb/2+'px');st.setProperty('--fy',baixo+'px');st.setProperty('--fw',lb+'px');st.setProperty('--fb','auto')}
    else{const c_=M.larga?M.H-M.faixa-bt-24:h.el.querySelector('.nofone').offsetTop-8;if(M.larga){st.setProperty('--fx',M.cx-120+'px');st.setProperty('--fw','240px');st.setProperty('--fy',c_+8+'px');st.setProperty('--fb','auto')}r=Math.min(pw*.3,(c_-t)/2.3);cy=(t+c_)/2}
    M.heroi={y:(g-cy)/M.z,r:r/M.z}}
  M.rb=Math.max(80,41/M.z);M.fb=Math.max(27,16.5/M.z);
  NV=Math.max(2,Math.ceil((Math.max(M.cx,M.W-M.cx)/M.z+370)/(TAU*RE_)));D_=NV*TAU*RE_;
  const d=M.dpr,w=Math.round(M.W*d),q=Math.round(M.HL*d);if(cv.width!==w||cv.height!==q){cv.width=w;cv.height=q;cv.style.width=M.W+'px';cv.style.height=M.HL+'px'}
  /* a: começo do palco. b: fim. depois de um bloco, a cena já troca pronta, escondida atrás dele */
  VT=M.H*.62;FIM=raiz.scrollHeight-innerHeight;for(const k of CAPS){k.a=k.palco.offsetTop;k.pe=k.a+k.palco.offsetHeight}
  CAPS.forEach((k,i)=>{const p=CAPS[i-1];k.dep=!!p&&p.pe<k.a-2;k.top=k.dep?(p.pe+Math.max(p.pe,k.a-M.HL))/2:k.a;k.vt=k.dep?0:i?VT:0;k.ini=k.dep?k.a-M.H*.25:k.a+k.vt});
  CAPS.forEach((k,i)=>{const n=CAPS[i+1];k.fimQ=!n?Math.max(k.ini+10,FIM):n.dep?i?k.pe-M.H*.85:M.H*.42:n.top});
  BL=[...document.querySelectorAll('.bloco')].map(el=>({el,a:el.offsetTop,b:el.offsetTop+el.offsetHeight,claro:el.matches('.creme,.laranja')}));
  PR=PARADAS.map(([id,nome],i)=>{const k=CAP[id];return{id,nome,y:!i?-1:k?k.dep?k.a-M.H*.5:k.top+VT*.4:$(id).offsetTop-M.H*.5}})}

/* ---------- onde a rolagem está ---------- */
function leia(y){let i=0;while(i<CAPS.length-1&&y>=CAPS[i+1].top)i++;const k=CAPS[i];return{i,k,v:k.vt?clamp((y-k.top)/k.vt):1,q:clamp((y-k.ini)/(k.fimQ-k.ini))}}
const irPra=(id,foco=true)=>{const k=CAP[id],el=$(id);if(!el)return;mede();const y=k?k.i?k.dep?k.a:k.top+VT*1.02:0:el.offsetTop-M.topo+Math.max(0,parseFloat(getComputedStyle(el).paddingTop)-32),perto=Math.abs(y-scrollY)<M.H*3;if(!perto||parado()){scrollTo({top:y,behavior:'instant'});S=y;M.pulou=1}else scrollTo({top:y,behavior:'smooth'});const t=k?k.titulo:el.querySelector('h2');if(foco&&t)t.focus({preventScroll:true})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){e.preventDefault();abreMenu(false);if(a.id==='desce'&&a.hash==='#inicio'){/* o fim emenda no começo */dedo=performance.now()+2600;sentido=1;scrollTo({top:raiz.scrollHeight,behavior:parado()?'instant':'smooth'});if(parado())irPra('inicio')}else irPra(a.hash.slice(1),a.id!=='desce')}});
const menu_=$('menu'),cam_=$('caminhos'),abreMenu=v=>{cam_.classList.toggle('aberto',v);menu_.setAttribute('aria-expanded',v)};
menu_.addEventListener('click',()=>abreMenu(!cam_.classList.contains('aberto')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&cam_.classList.contains('aberto')){abreMenu(false);menu_.focus()}});document.addEventListener('pointerdown',e=>{if(!e.target.closest('#topo'))abreMenu(false)});
/* quem anda com Tab chega num botão de outra cena: a página vai junto */
document.addEventListener('focusin',e=>{const s=e.target.closest('section');if(!s||e.target.tabIndex<0||e.target.closest('.bloco'))return;const k=CAP[s.id];if(k&&leia(scrollY).k!==k)irPra(k.id,false)});

/* ---------- a fala da vez ---------- */
const F_=x=>Array.isArray(x)?x[tom]:x;
function escreve(k,n){const el=k.falas[n];if(!el)return;const x=TEXTOS[k.id][n],h=el.querySelector('h1,h2,h3'),p=el.querySelector('p'),t=k.id==='tedio'&&n?REGRAS[M.dia%5]:F_(x.t),d=F_(x.d);if(h.textContent!==t)h.textContent=t;if(p.textContent!==d)p.textContent=d}
function mostra(k,n){const el=k.muda?null:k.falas[n]||null;if(el===naTela)return;if(naTela)naTela.classList.remove('on');naTela=el;if(!el){M.tx=null;return}escreve(k,n);el.classList.add('on');caixaTexto(el)}
/* ela fala quando a cena está à vista, nunca atrás de um bloco */
function fala_(k,n,y){dono_=k;nDono=n;const prox=CAPS[k.i+1];livre=(!k.dep||y>=k.a-M.H*.45)&&(!prox||!prox.dep||y<=(k.i?k.pe-M.H*.5:M.H*.4));if(!livre||naTela===falou)return;falou=naTela;clearTimeout(vozT);if(somLigado&&!vendo){const el=naTela,f=falaDe(k,n);vozT=setTimeout(()=>naTela===el&&falaV(f),240)}}
let txEl=null;const caixaTexto=el=>{txEl=el};
function medeTexto(gy){if(!txEl)return;let x1=0,y1=0;for(const e of txEl.children){if(e.matches('.ouve,.ouvir')||(e.matches('.mao')&&!M.larga))continue;x1=Math.max(x1,txEl.offsetLeft+e.offsetWidth);y1=Math.max(y1,txEl.offsetTop+e.offsetTop+e.offsetHeight)}M.tx={x0:(M.lado-M.cx)/M.z,x1:(x1-M.cx)/M.z,y0:-gy/M.z,y1:(y1-gy)/M.z}}
/* cor nova: espera a de antes terminar, pra nunca piscar */
function veste(nome,el){const p=PAL[nome];raiz.style.setProperty('--cor',p.claro?'#12151C':'#FFF4EC');if(M.vem?M.vem.p===p:M.cor===p)return;if(M.vem&&T-M.vem.t<ABRE*.8&&!parado()&&!M.pulou)return;if(M.vem)M.cor=M.vem.p;if(M.cor===p){M.vem=null;return}const e=M.ela;M.vem={p,t:T,x:e?(e.x-M.cx)/M.z:0,y:e?(e.y-M.chao)/M.z:-200};if(parado()||M.pulou){M.cor=p;M.vem=null}
  raiz.style.setProperty('--fundo',rgb(p.a));if(nome!=='breu')pancada(M.vem?M.vem.x:0,.6)}

/* ---------- jeito e botão final ---------- */
const pils=[...document.querySelectorAll('.pil')];
pils.forEach((b,i)=>b.addEventListener('click',()=>{tom=i;pils.forEach((o,j)=>o.setAttribute('aria-pressed',i===j));sacode('sEla',i===2?.4:1);if(i<2)M.salto={t:T,h:i?50:96,d:i?.6:.44};X[i?'toc':'boing']();if(!i&&M.ela)respinga((M.ela.x-M.cx)/M.z,-150,14);/* tocar numa fala é pedir pra ouvir */if(!somLigado)ligaSom(true);clearTimeout(vozT);falou=naTela;falaV(AMOSTRA[i])}));
/* o toque segue pro Instagram. aqui ela só comemora */
$('chama').addEventListener('click',()=>{M.aceso=1;X.acende();vibra(16);sacode('sEla',1);M.salto={t:T,h:80,d:.5};if(M.ela)respinga((M.ela.x-M.cx)/M.z,-90,20)});

/* ---------- desenha o instante ---------- */
let S=scrollY,antes={i:-1,q:0};
const pos=(o,gy)=>{const alt=o.meio!==undefined?o.meio-o.r:o.meioDe?lerp(0,o.meioDe[1]-o.r,o.meioDe[2]):o.alt||0;return{alt,...o,...(o.meio!==undefined||o.meioDe?{alt}:{})}};
function desenha(){
  const e=leia(S),{i,k}=e,ant=CAPS[i-1];let v=e.v,q=e.q;const passou_=!ant||v>=(ant.semHora?.2:.5);
  let n=passou_?(k.b!==undefined&&q>=k.b?1:0):(ant.b<=1?1:0);const dono=passou_?k:ant;
  if(parado()){v=1;q=dono.fixo?dono.fixo[Math.min(n,dono.fixo.length-1)]:0}
  const kk=parado()?dono:k,aa=parado()?null:ant,m=meio(v),deriva=13;
  /* chão, câmera e o tanto que já andou */
  const gy=aa?lerp(aa.gy,kk.gy,m):kk.gy,W0=kk.i*D_;M.chao=gy;M.cam=aa?lerp(W0-D_+deriva,W0-(kk.volta?0:deriva),m)+(v>=1?lerp(0,kk.volta?0:2*deriva,q):0):W0;if(kk.i===0)M.cam=lerp(0,parado()?0:deriva,q);if(kk.volta)M.cam=aa?lerp(W0-D_+deriva,W0,m):W0;
  let ex=0;for(const o of CAPS)if(o.extra)ex+=o.i<kk.i?o.extra(1):o===kk?o.extra(q):0;M.fundo=M.cam+ex;
  const f=24/M.z;M.x0=-M.cx/M.z-f;M.x1=(M.W-M.cx)/M.z+f;M.y0=-gy/M.z-f;M.y1=(M.HL-gy)/M.z+f;medeTexto(gy);
  /* relógio e sol */
  const h0=aa?aa.hora:kk.hora,h1=kk.horaIni||kk.hora;let min=lerp(h0,h1,m);if(kk.volta)min=lerp(h1,kk.hora,meio(L_(.08,.9,q)));min=Math.round(min)%1440;const txt=kk.chao&&v>=1?kk.chao(q):null;M.hora=txt||`${min/60|0}:${String(min%60).padStart(2,'0')}`;M.sol=kk.volta?1:clamp((min-350)/1000);
  const temMao=o=>!!o.mao_&&(!M.larga||o.maoBaixa);M.verHora=aa?lerp(+!temMao(aa)&&!aa.semHora,+!temMao(kk),m):kk.semHora||temMao(kk)?0:1;if(kk.volta&&!M.larga)M.verHora=S_(0,.06,q);
  /* tudo parte daqui */
  const pal=dono.cor[Math.min(n,dono.cor.length-1)];veste(pal);mostra(dono,n);fala_(dono,n,scrollY);
  c.setTransform(M.dpr,0,0,M.dpr,0,0);c.globalAlpha=1;const u=T-M.tre.t,tr=parado()||u>.6?0:10*M.tre.k*Math.exp(-7*u);c.translate(M.cx+tr*Math.sin(u*70),gy+tr*Math.cos(u*83));c.scale(M.z,M.z);
  mundo();
  const lugar=o=>o.i*D_-M.cam,cena=(o,Q,qual,k_=1)=>{const x=lugar(o);if(!o[qual]||k_<.02||x+430<M.x0||x-430>M.x1)return;c.save();c.translate(x,0);if(k_<1)c.scale(k_,k_);o[qual](Q);c.restore()};
  /* na tela larga, o que sai encolhe no chão antes de chegar embaixo da fala */
  const some_=M.larga?1-meio(L_(.14,.46,v)):1;
  if(aa)cena(aa,1,'obj',some_);cena(kk,q,'obj');
  /* os dois viajam juntos de uma cena pra outra */
  const a1=pos(kk.eu(q)),b1=pos(kk.ela(q)),X0=lugar(kk);let eu={...a1,x:X0+a1.x},ela={...b1,x:X0+b1.x};
  if(aa&&v<1){const a0=pos(aa.eu(1)),b0=pos(aa.ela(1)),p0=lugar(aa),w=meio(clamp(aa.semHora?(v-.3)/.66:v*1.06));const j=(a,b,p,t,h)=>({...b,x:lerp(p+a.x,X0+b.x,t),alt:lerp(a.alt||0,b.alt||0,t)+h*4*t*(1-t),r:lerp(a.r||0,b.r||0,t),g:lerp(a.g??.35,b.g??.35,t),br:lerp(a.br||0,b.br||0,t),frio:lerp(a.frio||0,b.frio||0,t),fogo:lerp(a.fogo||0,b.fogo||0,t),olho:t<.5?a.olho:b.olho,roupa:t<.5?a.roupa:b.roupa,livre:a.livre&&t<.9});
    a0.r=a0.r||RE_;a1.r=a1.r||RE_;b0.r=b0.r||RF_;b1.r=b1.r||RF_;eu=j(a0,a1,p0,w,26);eu.rot=TAU*NV*(aa.i?w:w)+0;const fl=meio(v);ela=j(b0,b1,p0,fl,aa.i?M.larga?80:120:30);if(!M.larga&&!aa.semHora&&!kk.volta)ela.alt=Math.min(ela.alt,Math.max(M.alto-ela.r*3,b0.alt,b1.alt));ela.fogo=Math.max(ela.fogo,.8*Math.sin(Math.PI*v));ela.tomba=.35*Math.sin(Math.PI*v)}
  const s_=M.salto,su=s_&&!parado()?(T-s_.t)/s_.d:1;if(su<1)ela.alt=(ela.alt||0)+s_.h*4*su*(1-su);
  olho('ob',eu.olho);olho('oe',ela.olho);
  if(!eu.dentro){A.sac=M.sEu;const w=vira('eu',M.eu,.4,-.1);gente_({x:eu.x,y:0,alt:eu.alt||0,r:eu.r||RE_,rot:eu.rot,sq:eu.sq,g:eu.g??.35,roupa:eu.roupa,t:T,olho:M.ob,fx:w[0],fy:w[1]})}
  if(aa&&v<1)cena(aa,1,'frente',some_);cena(kk,q,'frente');
  {A.sac=M.sEla;const w=vira('ela',M.ela,-.3,.1),r=ela.r||RF_,fl=ela.fala&&falando()&&!parado()?.5+.5*Math.sin(T*21):0,alt=ela.alt||0;if(!ela.livre&&alt<160)caixa(ela.x-r*.8*(1-alt/260),-7,r*1.6*(1-alt/260),16,8,'rgba(18,21,28,.2)');brasa_({x:ela.x,y:-alt-r,r,br:ela.br,frio:ela.frio,fogo:(ela.fogo||0)+.3*fl,sq:(1-(ela.sq??1))+.09*fl,rot:ela.tomba,t:T,olho:M.oe,halo:.32,fx:w[0],fy:w[1]})}
  soltas();
  /* o que estala no caminho, só pra frente */
  if(!parado()&&!M.pulou&&k.marcos){const de=antes.i===i?antes.q:antes.i<i?0:2;for(const[m_,f_]of k.marcos)if(de<m_&&q>=m_)f_.call(k)}
  /* palavra de uma cena não invade a outra */
  if(antes.i!==i)for(const p of M.pal)p.d=Math.min(p.d,T-p.t+.15);
  if(antes.i!==i||q>.02||q===0)antes={i,q};M.pulou=0}

/* ---------- sem fim: a última imagem é igual à primeira ---------- */
let dedo=-9,sentido=0;
addEventListener('wheel',e=>{dedo=performance.now();sentido=e.deltaY},{passive:true});
let tocaY=0;addEventListener('touchstart',e=>{tocaY=e.touches[0].clientY},{passive:true});addEventListener('touchmove',e=>{dedo=performance.now();sentido=tocaY-e.touches[0].clientY;tocaY=e.touches[0].clientY},{passive:true});
addEventListener('keydown',e=>{if((e.key==='ArrowDown'||e.key==='PageDown'||(e.key===' '&&!e.shiftKey))&&!e.target.closest('button,a')){dedo=performance.now();sentido=1}});
function recomeca(){if(parado()||scrollY<raiz.scrollHeight-innerHeight-3||S<FIM-6||performance.now()-dedo>1600||sentido<=0)return;scrollTo({top:0,behavior:'instant'});S=0;M.dia++;M.acendeu=0;falou=null;M.par=[];M.pal=[];M.imp=[];antes={i:0,q:0};M.pulou=1;M.aceso=0}

/* ---------- dedo ---------- */
addEventListener('pointermove',e=>{mira={x:e.clientX,y:e.clientY,t:T}},{passive:true});
const EI=['Ei.','Opa.','Ai.','Faz cócega.'];let nEi=0,nCut=0;
/* qualquer lugar responde. no corpo, amassa. na janela, troca o motivo */
document.addEventListener('click',e=>{if(e.target.closest('button,a,.bloco,#topo'))return;const x=(e.clientX-M.cx)/M.z,y=(e.clientY-M.chao)/M.z,perto=o=>o&&Math.hypot(e.clientX-o.x,e.clientY-o.y)<o.r*1.25,k=leia(S).k;mira={x:e.clientX,y:e.clientY,t:T};po(x,y,8,{v:260,r:6,d:.45,cor:[OURO,CREME,FOGO],e:3.2,g:300});
  if(perto(M.ela)){sacode('sEla',1);pisca('oe','aperta');X.boing(320,.1);respinga(x,y,14,460);M.salto={t:T,h:44,d:.4};if(somLigado&&!falando()&&tom<2)falaV([CUTUCA[nCut++%4]])}else if(perto(M.eu)){sacode('sEu',1);pisca('ob','aperta');X.boing(210,.12);pow(EI[nEi++%4],x,y-90,{s:.6})}
  else if(k.id==='predio'&&x>30&&x<250&&y<-150){M.mot++;M.troca=T;X.boing(260,.12)}else X.toc()});

/* ---------- o relógio ---------- */
let cedo=0,pintou=-1,nomeP='';const desce=$('desce'),nomeD=desce.querySelector('span');
/* o botão de descer: sempre à vista, com o nome do que vem embaixo */
function aviso(y){let i=0;while(i<PR.length-1&&y>=PR[i+1].y)i++;const p=PR[(i+1)%PR.length];if(p.id!==nomeP){nomeP=p.id;nomeD.textContent=p.nome;desce.setAttribute('href','#'+p.id)}
  const Y=y+innerHeight-34,b=BL.find(b=>Y>=b.a&&Y<b.b);desce.classList.toggle('clara',b?!b.claro:!M.cor.claro);desce.classList.toggle('some',!!vendo&&vendo.dentro&&!vendo.querySelector('video').paused)}
function volta(t){requestAnimationFrame(volta);let dt=(t-cedo)/1e3;if(parado()&&dt<.1)return;cedo=t;dt=clamp(dt,0,.1);T+=dt;ferve=parado()?0:Math.floor(T*6)%3;const y=scrollY,tapado=BL.some(b=>b.a<=y&&b.b>=y+innerHeight);aviso(y);
  /* bloco cobrindo tudo: troca a cena escondida e descansa */
  if(tapado){S=y;const i=leia(y).i;if(i===pintou&&!M.vem)return;pintou=i;M.pulou=1;M.par=[];M.pal=[];antes={i,q:0};desenha();return}pintou=-1;
  S=parado()||Math.abs(y-S)<.3?y:S+(y-S)*(1-Math.exp(-dt*11));recomeca();desenha()}

/* ---------- vídeos: em pé, dentro do celular. a prévia roda muda. o toque abre inteiro, com som ---------- */
for(const f of document.querySelectorAll('.fone')){const v=f.querySelector('video'),b=f.querySelector('.play'),id=f.dataset.video;
  v.controls=false;v.removeAttribute('src');
  f.previa=()=>{f.classList.remove('toca');v.controls=false;v.muted=true;v.loop=true;if(parado()){v.removeAttribute('src');v.load();return}v.src=`video/${id}-previa.mp4`;if(f.dentro)v.play().catch(()=>{})};
  b.addEventListener('click',()=>{if(vendo&&vendo!==f)vendo.previa();clearTimeout(vozT);calaV();vendo=f;f.classList.add('toca');v.loop=false;v.muted=false;v.volume=1;v.controls=true;v.src=`video/${id}.mp4`;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}v.play().catch(()=>{});v.focus({preventScroll:true})});
  v.addEventListener('ended',()=>{if(vendo!==f)return;vendo=null;b.querySelector('i').textContent='Ver de novo';f.previa()});
  new IntersectionObserver(l=>{f.dentro=l.at(-1).isIntersecting;if(vendo===f){if(!f.dentro){v.pause();vendo=null;f.solta=1}return}if(!f.dentro){v.pause();return}if(f.solta){f.solta=0;vendo=f;return}if(!f.viu){f.viu=1;f.previa()}else if(!v.controls)v.play().catch(()=>{})},{threshold:.35}).observe(f)}
/* as falas chegam antes do toque, pra ela responder na hora */
addEventListener('load',()=>setTimeout(trazVoz,1200));

mede();requestAnimationFrame(t=>{cedo=t;volta(t)});
/* a barra do celular que some e volta não conta como tela nova */
let esperaM=0,larg0=innerWidth,alt0=innerHeight;addEventListener('resize',()=>{FIM=raiz.scrollHeight-innerHeight;const u=CAPS.at(-1);u.fimQ=Math.max(u.ini+10,FIM);if(innerWidth===larg0&&Math.abs(innerHeight-alt0)<130)return;clearTimeout(esperaM);esperaM=setTimeout(()=>{larg0=innerWidth;alt0=innerHeight;mede()},80)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(mede);
addEventListener('load',mede);
