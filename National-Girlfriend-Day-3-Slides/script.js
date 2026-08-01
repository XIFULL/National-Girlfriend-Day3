const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".progress-dot")];
const kissButton = document.getElementById("kissButton");
const kissReaction = document.getElementById("kissReaction");
const restartButton = document.getElementById("restartButton");
const foreverButton = document.getElementById("foreverButton");
const heartLayer = document.getElementById("floating-hearts");

let currentSlide = 0;

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(slides.length - 1, index));

  slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showSlide(currentSlide + 1));
});

kissButton.addEventListener("click", () => {
  kissButton.style.display = "none";
  document.querySelector(".hero-heart-wrap").style.display = "none";
  kissReaction.classList.add("show");
  burstHearts(30);
});

restartButton.addEventListener("click", () => {
  kissReaction.classList.remove("show");
  kissButton.style.display = "";
  document.querySelector(".hero-heart-wrap").style.display = "";
  showSlide(0);
});

foreverButton.addEventListener("click", () => {
  burstHearts(55);
  foreverButton.textContent = "Always ❤️";
});

function makeHeart(x, delay = 0, burst = false) {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = ["❤", "♡", "💗", "💕"][Math.floor(Math.random() * 4)];
  heart.style.left = `${x}%`;
  heart.style.fontSize = `${burst ? 18 + Math.random() * 30 : 14 + Math.random() * 18}px`;
  heart.style.animationDuration = `${burst ? 2.8 + Math.random() * 2 : 6 + Math.random() * 5}s`;
  heart.style.animationDelay = `${delay}s`;
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 12000);
}

function burstHearts(amount) {
  for (let i = 0; i < amount; i++) {
    makeHeart(25 + Math.random() * 50, Math.random() * .6, true);
  }
}

setInterval(() => makeHeart(Math.random() * 100), 850);

let touchStartX = 0;
document.addEventListener("touchstart", e => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

document.addEventListener("touchend", e => {
  const delta = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(delta) < 65) return;
  if (delta < 0 && currentSlide < slides.length - 1) showSlide(currentSlide + 1);
  if (delta > 0 && currentSlide > 0) showSlide(currentSlide - 1);
}, { passive: true });
