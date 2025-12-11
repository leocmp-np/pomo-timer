// --- 1. SELEZIONE ELEMENTI DOM ---
const timerDisplay = document.getElementById('timer-display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const btnAggiornamento = document.getElementById('btn-aggiornamento');
const resetBtn = document.getElementById('reset-btn');

const inputMinuti = document.getElementById('minuti-pomodoro');
const inputMinutiPausa = document.getElementById('minuti-pausa-pomodoro');

const btnAggiornamentoPausa = document.getElementById('btn-aggiornamento-pausa');
const timerText = document.getElementById('timer-text');

// --- 2. VARIABILI GLOBALI ---
let countdown = null;      // Conterrà l'ID del setInterval
let tempoRimasto = 0;      // Conterrà i secondi totali
const audioFine = new Audio("audio/alarm.wav");
let pauseInit = false;

// --- 3. INIZIALIZZAZIONE ---
// Appena carica la pagina, impostiamo il display
setDefaultDisplayTimer();

// --- 4. GESTIONE EVENTI (CLICK) ---

// BOTTONE AGGIORNA
btnAggiornamento.addEventListener('click', () => {
    let minutiScelti = getMinutes();
    
    if (minutiScelti <= 0) {
        alert("Inserisci un numero maggiore di 0");
    } else {
        // Aggiorna la variabile globale e il display
        tempoRimasto = minutiScelti * 60;
        aggiornaDisplayTimer(minutiScelti);
        
        // Se stavi contando, resetta tutto
        fermaTimer();
    }
});

btnAggiornamentoPausa.addEventListener('click',()=>{
    let minutiScelti = getPauseMinutes();
    if (minutiScelti <= 0) {
        alert("Inserisci un numero maggiore di 0");
    }else {
        // Aggiorna la variabile globale e il display
        tempoRimasto = minutiScelti * 60;
        if(!pauseInit){
            alert("Possibile solo durante pausa");
            return;
        }else{
            aggiornaDisplayTimer(minutiScelti);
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
        if(!pauseInit){
             minuti = getMinutes();
        }else{
            minuti = getPauseMinutes();
        }
        tempoRimasto = minuti * 60;
    }

    // Parte il timer
    dinamicaTimer(); // Eseguiamo subito per togliere il ritardo di 1 sec
    countdown = setInterval(dinamicaTimer, 10);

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

function aggiornaDisplayTimer(val) {
    timerDisplay.innerText = val + ":00";
}

//funzione richiamata una solo volta all'avvio del sito
function setDefaultDisplayTimer() {
    let defMinutes = getMinutes();
    tempoRimasto = defMinutes * 60;
    timerText.innerHTML="LAVORO";
    aggiornaDisplayTimer(defMinutes);
}

function setPauseDisplayTimer() {
    let defMinutes = getPauseMinutes();
    tempoRimasto = defMinutes * 60;
    timerText.innerHTML="PAUSA";
    aggiornaDisplayTimer(defMinutes);
}
