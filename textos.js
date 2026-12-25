/* tudo que a Faísca escreve na página, igual ao index.html. cada cena tem um ou dois momentos: antes e depois.
   quando muda com o jeito dela, vira [debochada, mansa, calada]. a voz sai do mesmo texto, se existir gravação */
const TEXTOS={
 inicio:[{t:'A brasa que nunca apaga.',d:'Eu sou a Faísca, um app pra quem tem TDAH ou superdotação. Em breve.'}],
 abas:[{t:'Tudo isso antes das 9h.',d:'E ainda nem saiu da cama.'},{t:'Uma coisa por vez.',d:'Eu te mostro a da hora. O resto espera.'}],
 predio:[{t:'Teu alarme vira um prédio.',d:'Numa janela, tu. Na outra, o que te tira da cama.'},{t:['Olha quem apareceu.','Olha que dia bonito.','Bom dia.'],d:['O sol sobe contigo. Bronca não tem.','O sol sobe contigo. Sem pressa.','O sol sobe contigo.']}],
 porta:[{t:'Sair agora: R$ 5.',d:'Atrasar: R$ 28. Eu faço a conta antes da porta.'},{t:'R$ 23 ficaram contigo.',d:['Ninguém nem olhou.','Chegou inteiro. Chegou em paz.','No teu bolso.']}],
 ponto:[{t:'Bate o ponto.',d:'Antes de sentar. Eu te lembro na hora.'},{t:'Confere.',d:['7:58. Tá anotado. Pode esquecer.','7:58. Tá guardado. Pode sentar.','7:58.']}],
 compra:[{t:'Quer esse tênis agora?',d:'Fogo de palha passa. Espera comigo.'},{t:'Fogo de palha.',d:['R$ 399 ficaram contigo. Amanhã eu pergunto de novo.','Passou. Amanhã eu pergunto se tu ainda quer.','Amanhã eu pergunto.']}],
 ruim:[{t:'Perdeu a manhã?',d:'Acontece. Nada zerou.'},{t:'O dia continua daqui.',d:'Um dia ruim não é o fim de tudo.'}],
 tarefa:[{t:'Louça de três dias.',d:'Desse tamanho ninguém começa.'},{t:'Um copo. Um só.',d:'Eu corto até caber.'}],
 tedio:[{t:'Tédio dói.',d:'Entendeu na primeira, cansou na segunda.'},{t:'Narra como se fosse final.',d:'Eu mudo a regra. Tu termina.'}],
 jeito:[{t:'E eu, falo como?',d:'Toca numa. Dá pra trocar depois.'}],
 fim:[{t:'Quase acesa.',d:'Em pré-lançamento. Quando abrir, eu conto no @marllongabrel.'}],
 laco:[{t:'Amanhã tem de novo.',d:'Eu também.'}]
};
/* a cada volta do dia, a regra contra o tédio é outra */
const REGRAS=['Narra como se fosse final.','Termina antes da música.','Me ensina enquanto faz.','Acha um jeito mais rápido.','Faz como se fosse ao vivo.'];
/* o que ela diz em cada jeito */
const AMOSTRA=['O sol chegou primeiro.','Tô aqui contigo.',''];
