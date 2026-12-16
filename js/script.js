// Domande del gioco: "giusta" è la posizione della risposta corretta (si parte da 0)
const domande = [
  { testo: "Che cos'è lo SPID?", risposte: ["Un social network", "Un sistema di identità digitale", "Un antivirus"], giusta: 1,
    spiega: "SPID è il Sistema Pubblico di Identità Digitale." },
  { testo: "Che cosa ha in più la CIE?", risposte: ["È un documento con microchip", "È un'email", "Non serve online"], giusta: 0,
    spiega: "La CIE è un documento d'identità e permette anche di accedere online." },
  { testo: "Un SMS ti chiede la password dello SPID. Che fai?", risposte: ["La invio subito", "Clicco il link", "Non rispondo e controllo sul sito ufficiale"], giusta: 2,
    spiega: "Può essere una truffa: non dare mai le tue credenziali." },
  { testo: "Oltre ai vantaggi, qual è un rischio?", risposte: ["Il furto di credenziali", "File più lunghe allo sportello", "Nessuno"], giusta: 0,
    spiega: "Chi ruba le credenziali può compromettere i tuoi account." },
  { testo: "L'identità digitale nei social eliminerebbe il cyberbullismo?", risposte: ["Sì, del tutto", "No, serve anche educazione e moderazione"], giusta: 1,
    spiega: "Identificare una persona non le impedisce di offendere." },
  { testo: "Chi può richiedere lo SPID per un minorenne?", risposte: ["Un compagno di classe", "Un genitore", "Nessuno"], giusta: 1,
    spiega: "Lo SPID per minorenni viene richiesto da un genitore." },
  { testo: "Ti arriva una richiesta di accesso che non hai fatto. Che fai?", risposte: ["Non la approvo", "La approvo per farla sparire"], giusta: 0,
    spiega: "Qualcuno potrebbe conoscere la tua password: cambiala." },
  { testo: "Quale livello SPID richiede anche un dispositivo fisico?", risposte: ["Il primo", "Il secondo", "Il terzo"], giusta: 2,
    spiega: "Il livello 3 è quello con la protezione più forte." }
];

let numero = 0;
let punti = 0;

const domanda = document.getElementById("domanda");
const risposte = document.getElementById("risposte");
const feedback = document.getElementById("feedback");
const punteggio = document.getElementById("punteggio");
const avanti = document.getElementById("avanti");

// Mostra la domanda attuale con un pulsante per ogni risposta
function mostraDomanda() {
  domanda.textContent = domande[numero].testo;
  risposte.textContent = "";
  feedback.textContent = "";
  punteggio.textContent = "Punteggio: " + punti;
  avanti.hidden = true;
  for (let i = 0; i < domande[numero].risposte.length; i++) {
    const bottone = document.createElement("button");
    bottone.type = "button";
    bottone.className = "w3-button risposta";
    bottone.textContent = domande[numero].risposte[i];
    bottone.onclick = function () { controlla(i); };
    risposte.appendChild(bottone);
  }
}

// Controlla la risposta scelta e blocca gli altri pulsanti
function controlla(scelta) {
  if (scelta === domande[numero].giusta) {
    punti++;
    feedback.textContent = "Giusto! " + domande[numero].spiega;
  } else {
    feedback.textContent = "Sbagliato. " + domande[numero].spiega;
  }
  for (const bottone of risposte.children) {
    bottone.disabled = true;
  }
  punteggio.textContent = "Punteggio: " + punti;
  avanti.textContent = "Avanti";
  avanti.hidden = false;
}

// Passa alla domanda successiva, mostra il risultato oppure ricomincia
avanti.onclick = function () {
  numero++;
  if (numero < domande.length) {
    mostraDomanda();
  } else if (numero === domande.length) {
    domanda.textContent = "Hai fatto " + punti + " punti su " + domande.length + ".";
    risposte.textContent = "";
    feedback.textContent = "Rileggi le sezioni del sito per approfondire.";
    punteggio.textContent = "";
    avanti.textContent = "Rigioca";
  } else {
    numero = 0;
    punti = 0;
    mostraDomanda();
  }
};

mostraDomanda();

// Pioggia di caratteri nella testata
const tela = document.getElementById("pioggia");
const penna = tela.getContext("2d");
const gocce = [];

function disegna() {
  if (tela.width !== tela.clientWidth) {
    tela.width = tela.clientWidth;
    tela.height = tela.clientHeight;
  }
  // Un velo scuro fa sbiadire i caratteri precedenti
  penna.fillStyle = "rgba(7, 17, 11, 0.15)";
  penna.fillRect(0, 0, tela.width, tela.height);
  penna.fillStyle = "#4ee27a";
  penna.font = "14px monospace";
  for (let i = 0; i < tela.width / 18; i++) {
    if (gocce[i] === undefined || gocce[i] > tela.height) {
      gocce[i] = Math.random() * tela.height;
    }
    penna.fillText(Math.floor(Math.random() * 2), i * 18, gocce[i]);
    gocce[i] += 16;
  }
}

// Niente animazione per chi ha chiesto di ridurre i movimenti
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(disegna, 90);
}
