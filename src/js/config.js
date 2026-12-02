const FALAS_BALAO = [
  "feliz aniversario, maninha!",
  "achou que eu ia esquecer do seu dia?\neu disse que agora não esqueço mais.",
  "já que eu nao to perto o bastante para comemorar da forma que eu gostaria, entao preparei um bolo pra você.",
  "espero que goste, e que esse dia de hoje seja incrivel pra você.\n\nfiz um cartão de aniversáio pra vc também, leia ele."
];

const MENSAGEM = {
  titulo: "Feliz Aniversário!",
  texto: "Podemos até não estar tão próximos quanto gostaria de estar. Talvez em todo esse tempo, eu não tenha transmitido da forma que eu gostaria tudo o que significaram as histórias que compartilhamos." +
         "\nCompartilhamos mundos, ligações, conversas, risadas, músicas e cantorias horríveis e desafinadas, e esse é o tipo de coisa que distância alguma nunca vai apagar, não importa o tempo que passe, pois isso significou muito pra mim. Eu não te chamo de irmã à toa, e mesmo que o tempo voe, você nunca irá perder esse título, e muito menos esse lugar na minha vida." +
         "\n\nE isso tudo é para fazer você lembrar o quão incrível você é. Eu espero que esse dia, e que a sua vida pelos longos anos seguintes, sejam tão incríveis quanto a pessoa que você é." +
         "\n\nEspero que ainda possamos compartilhar mais histórias daqui pra frente, e talvez criar novos mundos — já faz um bom tempo que não jogamos, afinal. Eu estou com saudades." +
         "\n\nFeliz aniversário, maninha!",
  assinatura: "~ gaah ♥"
};

const path = 'assets/';
const ASSETS = {
  bg: path + 'background.png',
  boyIdle: path + 'gaah_idle.png',
  boyWalk1: path + 'gaah_walk1.png',
  boyWalk2: path + 'gaah_walk2.png',
  boyNoCake: path + 'gaah_nocake.png',
  ketBack: path + 'ket_back.png',
  ketLeft: path + 'ket_left.png',
  ketCake: path + 'ket_cake.png'
};

const DISTANCIA_VIRAR = 0.25;
const DISTANCIA_ENTREGAR = 0.085;
const CHARS_PER_SECOND = 18;
const TEMPO_LEITURA_BALAO = 2.2;

document.getElementById('cardTitle').textContent = MENSAGEM.titulo;
document.getElementById('cardBody').textContent = MENSAGEM.texto;
document.getElementById('cardSignature').textContent = MENSAGEM.assinatura;
