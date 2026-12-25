/* tudo que a Faísca escreve nas cenas, igual ao index.html. cada cena tem um ou dois momentos: antes e depois.
   quando muda com o jeito dela, vira [debochada, mansa, calada].
   v: o que ela fala ali, na mesma ordem. nome solto = fala dos vídeos (tabela em monta_voz.py). d: m: s: = fala do app, por jeito.
   regra: toda cena tem voz. mudou o texto? troca a fala junto e roda python landing/monta_voz.py */
const TEXTOS={
 inicio:[{t:'A brasa que nunca apaga.',d:'Um app que organiza o dia de quem tem TDAH ou superdotação.',v:['sou','brasa']}],
 abas:[{t:'Cabeça cheia?',d:'Joga tudo aqui.',v:[['cheia'],['m:joga tudo aqui'],['s:joga tudo aqui']]},{t:'Eu guardo.',d:'E te devolvo uma.',v:[['guardo'],['m:eu guardo'],[]]}],
 predio:[{t:'De manhã, eu te acordo.',d:'Numa janela, tu. Na outra, o que te tira da cama.',v:['manha']},{t:['Olha quem apareceu.','Olha que dia bonito.','Bom dia.'],d:['O sol sobe contigo. Bronca não tem.','O sol sobe contigo. Sem pressa.','O sol sobe contigo.'],v:[['d:olha quem apareceu'],['m:olha que dia bonito'],['s:bom dia']]}],
 porta:[{t:'Sai agora, R$ 5.',d:'Enrola, R$ 28. Eu faço a conta antes da porta.',v:['sai']},{t:'R$ 23 ficaram contigo.',d:['Ninguém nem olhou.','Chegou inteiro. Chegou em paz.','No teu bolso.'],v:['ficaram']}],
 ponto:[{t:'Bate o ponto.',d:'Antes de sentar. Eu te lembro na hora.',v:[['d:bate o ponto','d:antes de sentar'],['m:bate o ponto','m:antes de sentar'],['s:bate o ponto']]},{t:'Confere.',d:'7:58. Tá tudo anotado.',v:[['d:confere','anotado'],['m:confere'],[]]}],
 compra:[{t:'Viu promoção?',d:'Deixa comigo até amanhã.',v:['promo']},{t:'Fogo de palha.',d:['R$ 399 ficaram contigo. Amanhã tu decide.','R$ 399 ficaram contigo. Amanhã tu decide.','Amanhã tu decide.'],v:[['d:fogo de palha','decide'],['m:fogo de palha','decide'],[]]}],
 ruim:[{t:'Perdeu a manhã?',d:'Acontece. Nada zerou.',v:[['d:perdeu a manha','d:acontece'],['m:perdeu a manha','m:acontece'],['s:perdeu a manha']]},{t:'O dia continua daqui.',d:'Um dia ruim não é o fim de tudo.',v:[['d:o dia continua daqui','d:um dia ruim nao e o fim de tudo'],['m:o dia continua daqui','m:um dia ruim nao e o fim de tudo'],['s:um dia ruim nao e o fim de tudo']]}],
 tarefa:[{t:'Tarefa de vinte minutos.',d:'Três dias carregando.',v:['vinte','dias']},{t:'Uma coisa. Só uma.',d:'Um copo. É assim que começa.',v:['uma','so','assim']}],
 tedio:[{t:'Isso não é preguiça.',d:'Preguiça descansa.',v:['preg','desc']},{t:'Narra como se fosse final.',d:'Eu mudo a regra. E tu nem bocejou.',v:['d:e tu nem bocejou']}],
 jeito:[{t:'E eu, falo como?',d:'Toca numa e escuta.',v:['d:e eu falo como']}],
 fim:[{t:'Quase acesa.',d:'Em breve na App Store e no Google Play. Eu conto no @marllongabrel.',v:['breve']}],
 laco:[{t:'Boa noite.',d:'Amanhã tem de novo. Eu também.',v:[['d:boa noite'],['m:boa noite'],['s:boa noite']]}]
};
/* a cada volta do dia, a regra contra o tédio é outra */
const REGRAS=['Narra como se fosse final.','Termina antes da música.','Me ensina enquanto faz.','Acha um jeito mais rápido.','Faz como se fosse ao vivo.'];
/* o que ela diz em cada jeito, e quando alguém cutuca */
const AMOSTRA=[['bora'],['sempressa'],['s:oi']],CUTUCA=['opa','sei','pai','justo'];
/* o caminho da página, na ordem. o botão de descer sempre mostra o nome do próximo */
const PARADAS=[['inicio','Começa outro dia'],['video','Vê como funciona'],['dia','Um dia comigo'],['abas','6:12, cabeça cheia'],['predio','6:30, acordar'],['porta','7:10, sair'],['ponto','7:58, o ponto'],['compra','10:20, a compra'],['ruim','13:00, dia ruim'],['tarefa','15:00, a louça'],['tedio','17:00, o tédio'],['jeito','18:30, minha voz'],['mais','Mais um vídeo'],['papo','Perguntas'],['fim','Quase lá'],['rodape','Tem mais'],['laco','Boa noite']];
