const word = "Hello";
const typed = document.getElementById("typed");
let i = 0;

function type() {
  if (i < word.length) {
    typed.textContent += word[i];
    i++;
    setTimeout(type, 250);
  }
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typed.textContent = word;
} else {
  setTimeout(type, 500);
}