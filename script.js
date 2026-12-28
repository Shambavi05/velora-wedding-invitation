
const experience = document.getElementById("experience");
const enterButton = document.getElementById("enterButton");
const welcome = document.getElementById("welcome");

const music = document.getElementById("weddingMusic");
const musicStatus = document.getElementById("musicStatus");
const replayButton = document.getElementById("replayButton");
const stars = document.getElementById("stars");

let doorTimer;
let introTimer;
let posterTimer;

let isPlaying = false;


// =========================================
// CREATE PERMANENT ROSE PETALS
// VISIBLE THROUGHOUT THE ENTIRE PAGE
// =========================================

const petalLayer = document.createElement("div");

petalLayer.className = "petal-layer";
petalLayer.setAttribute("aria-hidden", "true");

experience.appendChild(petalLayer);

for (let i = 0; i < 45; i++) {

  const petal = document.createElement("span");

  petal.className = "rose-petal";

  const duration = 8 + Math.random() * 8;

  petal.style.left = `${Math.random() * 100}%`;

  petal.style.setProperty(
    "--size",
    `${12 + Math.random() * 13}px`
  );

  petal.style.setProperty(
    "--duration",
    `${duration}s`
  );

  petal.style.setProperty(
    "--delay",
    `${-Math.random() * duration}s`
  );

  petal.style.setProperty(
    "--drift",
    `${-80 + Math.random() * 160}px`
  );

  petal.style.setProperty(
    "--end-drift",
    `${-100 + Math.random() * 200}px`
  );

  petalLayer.appendChild(petal);
}


// =========================================
// CREATE BACKGROUND STARS
// =========================================

function addStars() {

  stars.innerHTML = "";

  for (let i = 0; i < 65; i++) {

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay =
      Math.random() * 4 + "s";

    star.style.animationDuration =
      (2 + Math.random() * 3) + "s";

    stars.appendChild(star);
  }
}

addStars();


// =========================================
// CLEAR ALL TIMERS
// =========================================

function clearSequenceTimers() {

  clearTimeout(doorTimer);
  clearTimeout(introTimer);
  clearTimeout(posterTimer);

}


// =========================================
// START INVITATION
// =========================================

function openInvitation() {

  if (isPlaying) return;

  isPlaying = true;

  enterButton.disabled = true;

  clearSequenceTimers();

  experience.classList.remove(
    "doors-open",
    "show-brand-text",
    "show-poster",
    "ended"
  );

  welcome.classList.add("leaving");

  replayButton.classList.remove("show");


  // START WEDDING MUSIC

  musicStatus.classList.add("show");

  musicStatus.textContent = "♫ WEDDING MUSIC";

  music.play()
    .then(() => {

      musicStatus.textContent = "♫ MUSIC PLAYING";

    })
    .catch(() => {

      musicStatus.textContent = "♫ MUSIC UNAVAILABLE";

    });


  // OPEN TEMPLE DOORS

  doorTimer = setTimeout(() => {

    experience.classList.add("doors-open");

    replayButton.classList.add("show");


    // SHOW BRAND INTRODUCTION

    introTimer = setTimeout(() => {

      showBrandText();

    }, 3000);

  }, 550);

}


// =========================================
// SHOW BRAND INTRODUCTION
// =========================================

function showBrandText() {

  experience.classList.add("show-brand-text");

  introTimer = setTimeout(() => {

    showWeddingPoster();

  }, 6000);

}


// =========================================
// SHOW WEDDING POSTER
// =========================================

function showWeddingPoster() {

  experience.classList.remove("show-brand-text");

  experience.classList.add("show-poster");

  posterTimer = setTimeout(() => {

    showEndingScreen();

  }, 15000);

}


// =========================================
// SHOW PROMOTIONAL ENDING
// =========================================

function showEndingScreen() {

  experience.classList.add("ended");

  musicStatus.textContent = "♫ THANK YOU FOR VISITING";

}


// =========================================
// REPLAY INVITATION
// =========================================

function replayReveal() {

  clearSequenceTimers();

  isPlaying = false;

  enterButton.disabled = false;


  // RESET MUSIC

  music.pause();

  music.currentTime = 0;


  // RESET ANIMATION CLASSES

  experience.classList.remove(
    "doors-open",
    "show-brand-text",
    "show-poster",
    "ended"
  );


  // RESTORE WELCOME SCREEN

  welcome.classList.remove("leaving");


  // HIDE REPLAY BUTTON

  replayButton.classList.remove("show");


  // RESET MUSIC STATUS

  musicStatus.textContent = "♫ WEDDING MUSIC";

  musicStatus.classList.remove("show");

}


// =========================================
// BUTTON EVENTS
// =========================================

enterButton.addEventListener("click", openInvitation);

replayButton.addEventListener("click", replayReveal);
