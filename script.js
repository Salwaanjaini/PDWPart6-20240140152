const slides = document.querySelectorAll(".slide");
const desc = document.getElementById("descText");

let index = 0;

const descriptions = [
  "Abu si manis, kucing kalem yang suka tidur 😴",
  "Leo si gemoy, kucing lucu yang aktif banget 🧡",
  "Sasa si cantik, kucing imut yang manja 💕"
];

function showSlide(i) {
  slides.forEach(s => s.classList.remove("active"));
  slides[i].classList.add("active");
  desc.textContent = descriptions[i];
}

document.getElementById("next").onclick = () => {
  index = (index + 1) % slides.length;
  showSlide(index);
};

document.getElementById("prev").onclick = () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
};