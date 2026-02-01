let screens = document.querySelectorAll(".screen");
let current = 0;
let musicStarted = false;

function showButton(screen) {
  let btn = screen.querySelector("button");
  if (btn) {
    setTimeout(() => {
      btn.classList.add("show");
    }, 800); // ⭐ perfect timing
  }
}

function nextScreen() {
  if (!musicStarted) {
    let music = document.getElementById("bgMusic");
    music.volume = 0.35;
    music.play();
    musicStarted = true;
  }

  screens[current].classList.remove("active");
  current++;
  screens[current].classList.add("active");
  showButton(screens[current]);
}

// YES button
document.querySelector(".yes")?.addEventListener("click", () => {
  nextScreen();
});

// NO button escape 😆
document.addEventListener("mousemove", () => {
  let noBtn = document.querySelector(".no");
  if (noBtn && noBtn.parentElement.classList.contains("active")) {
    noBtn.style.top = Math.random() * 80 + "%";
    noBtn.style.left = Math.random() * 80 + "%";
  }
});

// All normal buttons
document.querySelectorAll(".screen button:not(.yes):not(.no)")
  .forEach(btn => btn.addEventListener("click", nextScreen));

// First screen
window.onload = () => showButton(screens[0]);
