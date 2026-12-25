/* o dia, cena por cena. q vai de 0 a 1 enquanto a pessoa rola dentro da cena. nada aqui depende de clique.
   eu: a bolinha preta. ela: a Faísca. obj: a coisa da cena. marcos: o que estala quando a rolagem passa por ali */
const RE_=76,RF_=54,CAPS=[],CAP={};let tom=0;
const cap=(id,o)=>{o.id=id;o.i=CAPS.length;CAPS.push(o);CAP[id]=o};
/* de um ponto a outro pelo ar */
const voa_=(a,b,alt,t)=>({x:lerp(a.x,b.x,t),alt:lerp(a.alt||0,b.alt||0,t)+alt*4*t*(1-t),r:lerp(a.r||RE_,b.r||RE_,t)});
/* cai e quica, sem relógio: só a rolagem */
const quicou=t=>{const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d)return n*(t-=1.5/d)*t+.75;if(t<2.5/d)return n*(t-=2.25/d)*t+.9375;return n*(t-=2.625/d)*t+.984375};
const faz_=(f)=>{c.save();f();c.restore()};
/* a pessoa, desenhada dentro de alguma coisa */
const dentro_=(x,y,r,o={})=>{A.sac=M.sEu;const f=vira('eu',M.eu,.4,0);gente_({x,y,r,t:T,olho:M.ob,g:.35,fx:f[0],fy:f[1],sem:1,...o})};
const MOTIVOS=[['cafe','Café'],['bicho','Bicho'],['alguem','Alguém'],['ideia','Ideia'],['musica','Música'],['sol','Sol']];

/* o celular da abertura. ela mora dentro dele, apagada, e acende com a rolagem ou no botão */
function fone_(dy=0){const f=M.fone;if(!f)return;const{w,h}=f,b=w*.045,r=w*.17;c.save();c.translate(0,dy-f.y);caixa(-w/2,-h,w,h,r,CREME);caixa(-w/2+b,-h+b,w-2*b,h-2*b,r-b,'#1E222C');caixa(-w*.14,-h+b*2,w*.28,w*.07,w*.035,TINTA);if(f.hora)letra('5:58',w*.21,CREME,0,-h+w*.36);c.restore()}
const luzEla=()=>M.acendeu?S_(0,.5,T-M.acendeu):0;
/* 5:58 · a brasa acende */
cap('inicio',{hora:358,cor:['breu'],semHora:1,
 eu:()=>({x:-M.cx/M.z-220,olho:'espiral'}),
 ela(q){const l=luzEla();q=Math.max(q,l);const a=S_(.3,.7,q)*(M.larga?0:1);return{x:0,meio:M.heroi.y-M.heroi.r*.2*a,r:M.heroi.r*(1-.2*a),br:1-S_(.3,.7,q),frio:.55*(1-S_(0,.35,q)),fogo:S_(.35,.75,q)*.9,olho:q<.38?'dorme':'feliz',livre:1,fala:1}},
 obj:()=>fone_(),
 marcos:[[.38,()=>{if(M.acendeu)return;X.acende();sacode('sEla',1);respinga(0,-M.heroi.y,34,900);bate(.5)}]]});

/* 6:12 · tudo junto na cabeça */
const ABAS=['A hora\nsome','Não\ncomeço','Esqueci','Que\ntédio','Dia\nperdido','Gastei\nsem ver'];
const aba_=i=>{const r=M.rb,k=Math.min(1.25,Math.max(.9,(M.meia-r-20)/242)),y=r/80;return[[-242,-92],[-206,-262],[-82,-400],[82,-400],[206,-262],[242,-92]].map(([a,b])=>[a*k,b*Math.min(1.12,y)])[i]};
cap('abas',{hora:372,cor:['roxo','roxo'],b:.5,fixo:[.45,1],
 eu:q=>({x:0,sq:1-.2*S_(.08,.46,q)*(1-S_(.55,.8,q)),olho:q<.1?'dorme':q<.5?'espiral':q<.86?'leve':'feliz'}),
 ela(q){const k=clamp((q-.52)/.4)*6,topo={x:0,alt:Math.min(470,M.alto-128)};if(q<.52)return{...topo,olho:q<.3?'leve':'aperta',fogo:.3};if(k>=6)return{...voa_({x:aba_(5)[0],alt:-aba_(5)[1]-RF_,r:RF_},{x:158,alt:0,r:RF_},60,L_(.92,1,q)),olho:'feliz',fogo:.4};
  const i=Math.floor(k),f=meio(L_(0,.62,k-i)),p=n=>n<0?{x:0,alt:Math.min(470,M.alto-128),r:RF_}:{x:aba_(n)[0],alt:-aba_(n)[1]-RF_,r:RF_};return{...voa_(p(i-1),p(i),50,f),olho:'aperta',fogo:.8}},
 frente(q){const t=vivo(T),k=(q-.52)/.4*6;ABAS.forEach((s,i)=>{const e=L_(.02+i*.065,.16+i*.065,q);if(e<=0)return;const some=S_(i+.5,i+.78,k);if(some>=1)return;const[x,y]=aba_(i),Y=lerp(-1100,y,quicou(e)),nitido=longe(x,Y,M.rb),r=M.rb*(1+.16*Math.sin(Math.PI*some))*(1-some);
  if(nitido>0)em(x+Math.sin(t*.9+i*1.9)*5,Y+Math.cos(t*.8+i*2.3)*5,r/M.rb,Math.sin(t*.7+i)*.05,()=>{c.globalAlpha*=nitido;bola(0,0,M.rb,'#FFF');const l=s.split('\n'),f=M.fb;l.forEach((w,j)=>letra(w,f,TINTA,0,(j-(l.length-1)/2)*f*.98))})})},
 marcos:[...ABAS.map((_,i)=>[.155+i*.065,()=>{X.toc();sacode('sEu',.5)}]),...ABAS.map((_,i)=>[.52+(i+.62)/6*.4,()=>{const[x,y]=aba_(i);X.tapa();respinga(x,y,14,620);sacode('sEla',.7)}]),[.94,()=>X.salva()]]});

/* 6:30 · o alarme vira prédio */
const KP=1.5,JAN={x:-84*KP,alt:(ALTO-28-104)*KP+10,r:34*KP};
cap('predio',{hora:390,cor:['aurora','dia'],b:.46,fixo:[.3,.62],
 eu(q){const ini={x:-250},fora={x:-10};if(q<.13)return{...voa_(ini,JAN,170,meio(q/.13)),olho:'leve'};if(q>.66)return{...voa_(JAN,fora,130,meio(L_(.66,.84,q))),olho:q>.8?'feliz':'aperta',rot:TAU*meio(L_(.66,.84,q))};return{...JAN,dentro:1,olho:q<.4?'dorme':q<.47?'aperta':'feliz'}},
 ela:q=>({x:lerp(110,60,S_(.3,.42,q)),alt:ALTO*KP+(M.larga?36:clamp(M.alto-565,16,120))*Math.sin(Math.PI*L_(.34,.45,q)),olho:q<.44?'reta':'feliz',fogo:q<.44?.2:.6}),
 obj(q,cam){const e=q>.13&&q<.66,so=lerp(.16,1,S_(.4,.62,q)),j=S_(.42,.54,q);faz_(()=>{c.scale(KP,KP);fachada_({t:T,sol:so,jan:j,motivo:MOTIVOS[(M.dia+M.mot)%6][0],troca:M.troca,dentro:e?()=>dentro_(64,lerp(104,100,j),lerp(34,37,j)):null});
  c.font=`700 ${Math.max(19/(M.z*KP),21)}px "Atkinson Hyperlegible",Verdana,sans-serif`;c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#FFF';c.fillText('Tu',-84,-ALTO+172);c.fillText(MOTIVOS[(M.dia+M.mot)%6][1],84,-ALTO+172);c.textAlign='left'})},
 marcos:[[.13,()=>{X.pisa();sacode('sEu',.6)}],[.45,()=>{X.bam();X.passaro();sacode('sEla',1);sacode('sEu',1);bate(.7);pancada(0,.8);vibra(18)}],[.84,()=>{X.pisa();sacode('sEu',1);pancada(0,.5)}]]});

/* 7:10 · a hora de sair */
const KB=.57,VAGA={x:8,alt:115,r:33};
cap('porta',{hora:430,cor:['rua','rua'],b:.42,fixo:[.12,.7],
 extra:q=>3600*meio(L_(.36,.85,q)),
 eu(q){const ini={x:-242};if(q<.16)return{...ini,olho:'leve'};if(q<.32)return{...voa_(ini,VAGA,200,meio(L_(.16,.32,q))),olho:'aperta'};if(q<.87)return{...VAGA,dentro:1,olho:'feliz'};return{...voa_(VAGA,{x:-150},190,meio(L_(.87,.99,q))),olho:'feliz'}},
 ela(q){const anda=L_(.36,.85,q)>0&&q<.85;return{x:lerp(196,130,S_(.2,.36,q)),alt:424*KB+(anda&&!parado()?5*Math.abs(Math.sin(T*9)):0),olho:q<.3?'reta':'feliz',fogo:anda?.9:.3}},
 obj(q){const ro=this.extra(q),e=q>=.32&&q<.87,an=q>.36&&q<.85;faz_(()=>{c.scale(KB,KB);c.translate(46/KB-ro/KB,-10);onibus(ro/KB,0,T,{liga:an,vaga:2,dentro:e?x=>dentro_(x,-184,58):null})});
  const s=L_(.2,.36,q);if(s<1)faz_(()=>{c.globalAlpha*=clamp((1-s)*2.4)*longe(-50+s*220,-352-s*150,70);preco(-50+s*220,-352-150*Math.sin(s*2.2)+s*90,.56,-.05+s*2.6,'R$ 5')})},
 marcos:[[.02,()=>X.buzina()],[.21,()=>{X.tapa();vibra(10)}],[.32,()=>{X.pisa();X.motor(1.3);sacode('sEu',.8);sacode('sEla',.8);bate(.5)}],[.43,()=>{X.caixa();pow('+R$ 23',-90,-380,{s:.8,cor:PESSEGO,d:1.5})}],[.85,()=>X.freia()],[.99,()=>{X.pisa();sacode('sEu',.9);pancada(-150,.4)}]]});

/* 7:58 · o ponto */
const KM=.8;
cap('ponto',{hora:478,cor:['ouro','ouro'],b:.47,fixo:[.08,.8],
 eu:q=>({x:-166,roupa:1,olho:q<.12?'reta':q<.4?'aperta':'feliz',alt:60*Math.sin(Math.PI*L_(.52,.62,q))}),
 ela(q){const m=this.golpe(q);return{x:98*KM,alt:582*KM-m*30,sq:1-m*.25,olho:q>.33&&q<.42?'aperta':'feliz',fogo:.3}},
 golpe:q=>L_(.33,.36,q)*(1-S_(.36,.46,q)),
 frente(q){const a=meio(L_(.08,.2,q)),b=entraE(L_(.2,.26,q)),d=S_(.4,.45,q),f=L_(.48,.62,q),e=passou(f);let x=lerp(-60,98,a),y=lerp(-130,-150,a),r=lerp(-.2,0,a),s=.62;y=lerp(y,-262,b);if(d>0)y=lerp(-262,-120,d);if(f>0){x=lerp(98,20,e);y=lerp(-120,-440,e);s=lerp(.62,1.12,e);r=-.07*e}
  faz_(()=>{c.scale(KM,KM);if(q>=.2&&f<=0){c.beginPath();c.rect(-120,-238,420,420);c.clip()}cartao(x,y,s,r,q>.36?'7:58':'',1)})},
 obj(q){faz_(()=>{c.scale(KM,KM);maquina(98,this.golpe(q))})},
 marcos:[[.1,()=>X.voa()],[.36,()=>{X.bam();X.carimba();vibra([20,30,30]);bate(1);pancada(80,1);pow('CLAC!',70,-390,{s:.8})}],[.6,()=>{X.salva();sacode('sEu',.8)}]]});

/* 10:20 · segura a compra. a hora do chão vira 3, 2, 1 */
const KT=.86;
cap('compra',{hora:620,cor:['rubro','rubro'],b:.62,fixo:[.1,.9],
 chao:q=>q>.14&&q<.62?String(3-Math.min(2,Math.floor(L_(.14,.62,q)*3))):null,
 eu:q=>({x:-232,olho:q<.14?'espiral':q<.62?'aperta':'feliz',alt:70*Math.sin(Math.PI*L_(.68,.78,q))}),
 ela:q=>({x:232,olho:q<.62?'leve':'feliz',fogo:.3}),
 obj(q){const fo=1-S_(.12,.62,q),t=vivo(T);if(fo>.02){luz(0,-215,400,'255,150,60',.42*fo);for(const[r,o]of[[184,FOGO],[141,'#FF7A33'],[96,PESSEGO]]){c.save();c.translate(0,-190);volta_(r*(.45+.55*fo),0,1.05*fo,t);c.fillStyle=o;c.fill();c.restore()}}
  faz_(()=>{c.scale(KT,KT);caixa(-150,-132,300,132,[20,20,0,0],CREME);caixa(-170,-146,340,34,14,'#F3D9CB');tenis(0,-150,300,-.08+Math.sin(t*9)*.025*fo);const g=L_(.6,.74,q);if(g<1){c.globalAlpha*=clamp((1-g)*2);preco(24+g*160,-520+entraE(g)*420,.56,-.05+g*1.1,'R$ 399')}})},
 marcos:[[.14,()=>X.tic(0)],[.3,()=>X.tic(1)],[.46,()=>X.tic(2)],[.62,()=>{X.apaga();vibra([14,40,14]);po(0,-250,16,{f:'fumo',cor:'#E9CFC4',v:260,g:-260,r:26,d:1.3,l:200})}]]});

/* 13:00 · o dia ruim, e o dia que continua */
cap('ruim',{hora:780,cor:['chuva','abre'],b:.5,fixo:[.25,.85],
 eu:q=>({x:-74,g:lerp(.35,0,S_(0,.12,q))+.95*S_(.36,.62,q),sq:1-.13*S_(0,.2,q)*(1-S_(.5,.6,q)),olho:q<.4?'triste':q<.5?'leve':'feliz',alt:80*Math.sin(Math.PI*L_(.6,.74,q))}),
 ela:q=>({x:lerp(190,72,S_(.14,.4,q)),r:lerp(RF_,66,S_(.14,.4,q)),br:S_(.02,.16,q)*(1-S_(.44,.6,q)),frio:.5*S_(.05,.2,q)*(1-S_(.3,.42,q)),fogo:.3+.7*S_(.48,.58,q)-.5*S_(.8,1,q),olho:q<.44?'dorme':'feliz'}),
 obj(q){const s=S_(.46,.7,q),x=-40+s*(M.meia+520),e=S_(0,.12,q);if(s<1){const t=vivo(T);if(e>.02&&s<.5){c.save();c.globalAlpha*=e*(1-s*2);c.strokeStyle='#8FA3BA';c.lineWidth=7;c.lineCap='round';for(let i=0;i<13;i++){const u=mod(t*1.15+ac(91,i),1),X_=x-160+i*27,Y=lerp(-400,-20,u);if(Y>-24)continue;c.beginPath();c.moveTo(X_,Y);c.lineTo(X_-5,Y+34);c.stroke()}c.restore()}nuvem(x,-395+Math.sin(t*1.1)*6,1.12,'#7A8798')}},
 marcos:[[.42,()=>{X.sopra();respinga(0,-90,12,420)}],[.5,()=>{X.acende();vibra([14,40,20]);bate(.6);pancada(0,1);respinga(72,-90,26,820);sacode('sEla',1);sacode('sEu',.8)}],[.74,()=>{X.pisa();sacode('sEu',.9);pancada(-74,.5)}]]});

/* 15:00 · louça em pedaço. a pilha desmonta com a rolagem */
cap('tarefa',{hora:900,cor:['pia','pia'],b:.5,fixo:[.1,1],
 sai:q=>i=>L_(.2+(14-i)*.03,.34+(14-i)*.03,q),
 eu:q=>({x:-178,olho:q<.3?'triste':q<.72?'leve':'feliz',alt:70*Math.sin(Math.PI*L_(.84,.94,q))}),
 ela(q){const n=(q-.24)/.03,h=[];let a=0;for(const p of LOUCA){h.push(a);a+=p.h}h.push(a);const k=clamp(15-n,0,15),i=Math.floor(k),alt=lerp(h[i],h[Math.min(15,i+1)],k-i),t=vivo(T);return{x:66+(parado()?0:Math.sin(t*1.7+1.8)*13*k/15)+110*S_(.62,.76,q),alt:alt*(1-S_(.62,.76,q)),olho:q<.2?'reta':q<.68?'aperta':'feliz',fogo:q<.2?.25:.6}},
 obj(q){pilha(66,vivo(T),this.sai(q));const k=L_(.68,.8,q);if(k>0){copo(40,0,1.05*passou(k),0,0);if(k<1&&k>.3)estouro(40,-90,(k-.3)*.6,120,PESSEGO)}},
 marcos:[...Array.from({length:7},(_,i)=>[.22+i*.06,()=>{X.voa();sacode('sEla',.5)}]),[.74,()=>{X.salva();X.louca();vibra(16);pancada(40,.5)}]]});

/* 17:00 · tédio: a regra muda e a planilha anda */
cap('tedio',{hora:1020,cor:['cinza','festa'],b:.36,fixo:[.12,.95],
 eu(q){const r=M.dia%5,z=q<.34;return{x:-206,g:z?.12:.5,rot:z?.16:0,olho:z?'dorme':r===3?'aperta':'feliz',alt:z?0:(parado()?0:34*Math.abs(Math.sin(T*5))*(1-S_(.9,1,q)))}},
 ela:q=>({x:-26,alt:418,olho:q<.34?'reta':'feliz',fogo:q<.34?.2:.7}),
 obj(q){const cheia=q<.36?3:Math.round(lerp(3,28,L_(.38,.9,q))),r=M.dia%5;planilha(68,0,.95,r===3&&q>.4&&!parado()?.05*Math.sin(T*14):0,{cheia,cor:q<.36?undefined:VINHO});if(r===4&&q>.4){caixa(78,-492,214,76,38,TINTA);bola(114,-454,13,FOGO);letra('ao vivo',42,CREME,206,-456)}},
 frente(q){if(q<.34&&!parado())for(let i=0;i<3;i++){const u=(T*.22+i/3)%1;c.save();c.globalAlpha*=Math.sin(Math.PI*u);letra('z',44+u*26,TINTA,-160+u*46,-180-u*130);c.restore()}if(q>.38&&M.dia%5===0)microfone(-118,-118,.66,-.35)},
 marcos:[[.36,()=>{bate(.6);pancada(80,.9);sacode('sEu',1);sacode('sEla',1);vibra(12);const r=M.dia%5;if(r===0){X.torcida();pow('GOOOL!',-10,-300,{s:.86,d:1.5})}else if(r===1){X.festa();po(40,-300,12,{f:'nota',cor:[TINTA,VINHO,TEAL2],v:360,g:-120,r:24,d:1.8,l:420,em:.7})}else if(r===3){X.voa();pow('VUPT!',0,-300,{s:.86,d:1.2})}else X.boing(300,.12)}],[.9,()=>{X.salva();respinga(80,-300,20,760)}]]});

/* 18:30 · três jeitos de falar. aqui ela cresce, a pessoa toca e ouve */
cap('jeito',{hora:1110,cor:['tarde'],b:2,mao:1,fixo:[.5],
 eu:q=>({x:-190,olho:'leve'}),
 ela:q=>({x:70,r:[122,116,100][tom],fogo:[.6,.22,0][tom],olho:['curta','feliz','dorme'][tom],fala:1})});

/* 22:30 · pré-lançamento. o botão leva pro Instagram: o endereço fica no index.html */
cap('fim',{hora:1350,cor:['noite'],b:2,mao:1,fixo:[.5],
 eu:()=>({x:-92,g:1,olho:'leve'}),ela:()=>({x:88,r:84,fogo:M.aceso?1:.45,olho:'feliz'})});

/* a noite passa correndo e a brasa volta a ser a do começo. dali, o dia roda de novo */
cap('laco',{hora:1798,horaIni:1350,cor:['noite','breu'],b:.42,fixo:[.2,.2],volta:1,
 eu(q){const k=S_(.42,.58,q);return{x:lerp(-92,-M.cx/M.z-220,k),g:1-S_(.05,.3,q),olho:'dorme'}},
 obj:q=>{const k=meio(L_(.5,.92,q));if(k>0)fone_((1-k)*(M.H/M.z+200))},
 ela(q){const k=meio(L_(.44,.94,q)),b=S_(.08,.34,q);return{x:lerp(88,0,k),meioDe:[84,M.heroi.y,k],r:lerp(84,M.heroi.r,k),br:b,frio:.55*S_(.1,.4,q),fogo:.45*(1-b),olho:'dorme',livre:k>.02}}});
