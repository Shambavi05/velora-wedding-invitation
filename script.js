const experience = document.getElementById("experience");
const enterButton = document.getElementById("enterButton");
const welcome = document.getElementById("welcome");
const music = document.getElementById("weddingMusic");
const musicStatus = document.getElementById("musicStatus");
const replayButton = document.getElementById("replayButton");
const stars = document.getElementById("stars");

function addStars() {
  const count = window.innerWidth < 600 ? 28 : 55;
  for (let i = 0; i < count; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.setProperty("--speed", `${2 + Math.random() * 4}s`);
    star.style.animationDelay = `${Math.random() * 5}s`;
    stars.appendChild(star);
  }
}
addStars();

async function openInvitation() {
  // Browsers allow music playback after a visitor interacts with the page.
  try {
    await music.play();
    musicStatus.textContent = "♪ Enjoy the music";
  } catch (error) {
    musicStatus.textContent = "♪ Add wedding-music.mp3 to the assets folder";
  }
  musicStatus.classList.add("show");
  welcome.classList.add("leaving");
  // Small pause lets the welcome message fade before the doors move.
  window.setTimeout(() => {
    experience.classList.add("opened");
    replayButton.classList.add("show");
  }, 550);
}

function replayReveal() {
  experience.classList.remove("opened");
  replayButton.classList.remove("show");
  welcome.classList.remove("leaving");
  musicStatus.classList.add("show");
}

enterButton.addEventListener("click", openInvitation);
replayButton.addEventListener("click", replayReveal);

// AUTOMATIC PROMOTIONAL ENDING

let endingTimer;

enterButton.addEventListener("click", () => {
  clearTimeout(endingTimer);

  endingTimer = window.setTimeout(() => {
    experience.classList.add("ended");
  }, 15000);
});

// RESET ENDING WHEN REPLAYING

replayButton.addEventListener("click", () => {
  clearTimeout(endingTimer);
  experience.classList.remove("ended");
});
