// --- 1. SELEZIONE ELEMENTI DOM ---
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const btnAggiornamento = document.getElementById('btn-aggiornamento');
const resetBtn = document.getElementById('reset-btn');
const pomoCounterDisplay = document.getElementById('pomo-counter');

const inputMinuti = document.getElementById('minuti-pomodoro');
const inputMinutiPausa = document.getElementById('minuti-pausa-pomodoro');

const inputSecondi = document.getElementById('secondi-pomodoro');
const inputSecondiPausa = document.getElementById('secondi-pausa-pomodoro');

/*
Note:

-se si clicca reset nel momento di pausa torna nel momento lavoro
-aggiungere limitazioni ai minuti
-magari fai una modalità timer normale e una per lo studio

*/

const btnAggiornamentoPausa = document.getElementById('btn-aggiornamento-pausa');
const timerText = document.getElementById('timer-text');

// --- 2. VARIABILI GLOBALI ---
let countdown = null;      // Conterrà l'ID del setInterval
let tempoRimasto = 0;      // Conterrà i secondi totali
const audioFine = new Audio("audio/alarm.wav");
let pauseInit = false;

let pomoCounter = 0;

// --- 3. INIZIALIZZAZIONE ---
// Appena carica la pagina, impostiamo il display
setDefaultDisplayTimer();
pomoCounterDisplay.innerText = "COMPLETATI: " + pomoCounter;

// --- 4. GESTIONE EVENTI (CLICK) ---

// BOTTONE AGGIORNA
btnAggiornamento.addEventListener('click', () => {
    let minutiScelti = getMinutes();
    let secondiScelti = getSeconds();

    if (minutiScelti <= 0) {
        alert("Inserisci un numero maggiore di 0");
    } else {
        // Aggiorna la variabile globale e il display
        tempoRimasto = (minutiScelti * 60) + secondiScelti;
        if(pauseInit){
            alert("Possibile solo durante Lavoro");
            return;
        }else{
            aggiornaDisplayTimer(minutiScelti,secondiScelti);
        }
        // Se stavi contando, resetta tutto
        fermaTimer();
    }
});

btnAggiornamentoPausa.addEventListener('click',()=>{
    let minutiScelti = getPauseMinutes();
    let secondiScelti = getSeconds();

    if (minutiScelti <= 0) {
        alert("Inserisci un numero maggiore di 0");
    }else {
        // Aggiorna la variabile globale e il display
        tempoRimasto = (minutiScelti * 60) + secondiScelti;
        if(!pauseInit){
            alert("Possibile solo durante pausa");
            return;
        }else{
            aggiornaDisplayTimer(minutiScelti,secondiScelti);
        }
        // Se stavi contando, resetta tutto
        fermaTimer();
    }
})

// BOTTONE AVVIA
startBtn.addEventListener('click', () => {
    // Se il timer sta già andando, non fare nulla (evita doppi click)
    if (countdown) return;

    // Se tempoRimasto è 0 (es. utente non ha cliccato aggiorna), leggiamo l'input ora
    if (tempoRimasto === 0) {
        let minuti = 0;
        let secondi = 0;
        if(!pauseInit){
            minuti = getMinutes();
            secondi = getSeconds();
        }else{
            minuti = getPauseMinutes();
            secondi = getPauseSeconds();
        }
        tempoRimasto = (minuti * 60) + secondi;
    }

    // Parte il timer
    dinamicaTimer(); // Eseguiamo subito per togliere il ritardo di 1 sec
    countdown = setInterval(dinamicaTimer, 1000);

    // GESTIONE BOTTONI (UI)
    startBtn.disabled = true; // Disabilita Start
    stopBtn.disabled = false; // Abilita Stop
});

// BOTTONE STOP
stopBtn.addEventListener('click', () => {
    fermaTimer();
});

//BOTTONE RESET
resetBtn.addEventListener('click',()=>{
    timerReset();
});


// --- 5. LE FUNZIONI (MOTORE) ---

function dinamicaTimer() {
    let minuti = Math.floor(tempoRimasto / 60);
    let secondi = tempoRimasto % 60;


    // Formattazione: aggiunge lo zero se minore di 10 (es. "05")
    if (secondi < 10) {
        secondi = '0' + secondi;
    }else if(minuti < 10){
        minuti = '0' + minuti;
    }

    timerDisplay.innerText = `${minuti}:${secondi}`;

    if (tempoRimasto > 0) {
        tempoRimasto--;
    } else {
        // IL TEMPO È FINITO
        fermaTimer();
        //timerDisplay.innerText = "Finito!";
        audioFine.play(); // Suona il beep
        tempoRimasto = 0; // Reset sicurezza
        if(pauseInit == true){
            pauseInit = false;
            setDefaultDisplayTimer();
        }else{
            pauseInit = true;
            setPauseDisplayTimer();
            updatePomoCounter();
        }
    }
}

// Funzione unica per fermare il timer (usata sia dal tasto Stop che quando finisce il tempo)
function fermaTimer() {
    if (countdown) {
        clearInterval(countdown);
        countdown = null;
    }
    // Ripristina i bottoni
    startBtn.disabled = false;
    stopBtn.disabled = true;
}

//funzione per resettare il timer
function timerReset(){
    fermaTimer();
    setDefaultDisplayTimer();
}

//FUNZIONI PER OTTENERE MINUTI E SECONDI
function getMinutes() {
    // valueAsNumber è comodo: restituisce numero o NaN
    let val = inputMinuti.valueAsNumber;
    // Se è vuoto o non valido restituisce 0
    return val || 0; 
}

function getPauseMinutes(){
    let val = inputMinutiPausa.valueAsNumber;
    return val || 0;
}

function getSeconds(){
    let val = inputSecondi.valueAsNumber;
    return val || 0;
}

function getPauseSeconds(){
    let val = inputSecondiPausa.valueAsNumber;
    return val || 0;
}



function aggiornaDisplayTimer(valMin,valSec) {

    if(valSec < 10)
        valSec = '0' + valSec;
    timerDisplay.innerText = valMin +":"+ valSec;
}

function updatePomoCounter(){
    pomoCounter += 1;
    pomoCounterDisplay.innerText = "COMPLETATI: " + pomoCounter;
}

//funzione richiamata una solo volta all'avvio del sito
function setDefaultDisplayTimer() {
    let defMinutes = getMinutes();
    let defSeconds = getSeconds();
    tempoRimasto = (defMinutes * 60) + defSeconds;
    timerText.innerHTML="LAVORO";
    aggiornaDisplayTimer(defMinutes,defSeconds);
}

function setPauseDisplayTimer() {
    let defMinutes = getPauseMinutes();
    let defSeconds = getPauseSeconds();
    tempoRimasto = (defMinutes * 60) + defSeconds;
    timerText.innerHTML="PAUSA";
    aggiornaDisplayTimer(defMinutes,defSeconds);
}
