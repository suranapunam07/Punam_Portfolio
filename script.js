const word = "Hello";
const typed = document.getElementById("typed");
let i = 0;

function type() 
{
  if (i < word.length) 
{
    typed.textContent += word[i];
    i++;
    setTimeout(type, 250);
  }
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) 
{
  typed.textContent = word;
} else 
{
  setTimeout(type, 500);
}

const section = document.querySelector(".id-section");
const badge = document.querySelector(".badge");
const roleText = document.getElementById("role");
const roles = ["Full-Stack Developer", "Python & FastAPI Developer", "Data Analytics Learner"];
let r = 0, c = 0, deleting = false;

function typeRole() 
{
  const current = roles[r];
  c += deleting ? -1 : 1;
  roleText.textContent = current.slice(0, c);
  let delay = deleting ? 50 : 100;

  if (!deleting && c === current.length) 
  {
    deleting = true;
    delay = 1500;
  } else if (deleting && c === 0)
  {
    deleting = false;
    r = (r + 1) % roles.length;
    delay = 400;
  }
  setTimeout(typeRole, delay);
}

const observer = new IntersectionObserver((entries) => 
    {
  if (entries[0].isIntersecting) 
    {
    badge.classList.add("drop");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) 
    {
      roleText.textContent = roles[0];
    } else 
    {
      setTimeout(typeRole, 2700);
    }
    observer.disconnect();
  }
}, { threshold: 0.5 });

observer.observe(section);