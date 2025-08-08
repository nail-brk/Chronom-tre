let timer;
let isRunning = false;
let startTime;
let elapsedTime = 0;

const minutesSpan = document.getElementById("minutes"); // Span pour les minutes
const secondesSpan = document.getElementById("secondes"); // Span pour les secondes
const centiemesSpan = document.getElementById("centiemes"); // Span pour les centièmes

const startBtn = document.getElementById("demarrer"); // Bouton pour démarrer le chronomètre
const stopBtn = document.getElementById("arreter"); // Bouton pour arrêter le chronomètre
const resetBtn = document.getElementById("reset"); // Bouton pour réinitialiser le chronomètre

function startTimer() {
  // Fonction pour démarrer le chronomètre
  if (!isRunning) {
    isRunning = true;
    startTime = Date.now() - elapsedTime;
    timer = setInterval(updateTime, 10);
  }
}

function stopTimer() {
  // Fonction pour arrêter le chronomètre
  if (isRunning) {
    isRunning = false;
    clearInterval(timer);
  }
}

function resetTimer() {
  // Fonction pour réinitialiser le chronomètre
  isRunning = false;
  clearInterval(timer);
  elapsedTime = 0;
  minutesSpan.textContent = "00";
  secondesSpan.textContent = "00";
  centiemesSpan.textContent = "00";
}

function updateTime() {
  // Fonction pour mettre à jour le temps écoulé (Faite avec l'aide de l'IA)
  elapsedTime = Date.now() - startTime;
  let minutes = Math.floor(elapsedTime / 60000);
  let seconds = Math.floor((elapsedTime % 60000) / 1000);
  let centiemes = Math.floor((elapsedTime % 1000) / 10);

  minutesSpan.textContent = String(minutes).padStart(2, "0");
  secondesSpan.textContent = String(seconds).padStart(2, "0");
  centiemesSpan.textContent = String(centiemes).padStart(2, "0");
}

startBtn.addEventListener("click", startTimer); // Ajout de l'écouteur d'événement pour le bouton de démarrage
stopBtn.addEventListener("click", stopTimer); // Ajout de l'écouteur d'événement pour le bouton d'arrêt
resetBtn.addEventListener("click", resetTimer); // Ajout de l'écouteur d'événement pour le bouton de réinitialisation
