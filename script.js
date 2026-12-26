const skills = ["Python", "C", "C++","Java","HTML5", "CSS3", "JavaScript", "FastAPI","RestAPI's", "PostgreSQL", "MySQL","SQLAlchemy", "NumPy", "Pandas", "Matplotlib","Docker", "Git","GitHub","Postman", "Excel", "Power BI"];
const roles = ["Full-Stack Developer", "Python & FastAPI Developer", "Data Analytics Learner"];
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector) => document.querySelector(selector);

skills.forEach((skill, i) => {
  const chip = document.createElement("span");
  chip.className = "chip";
  chip.textContent = skill;
  chip.style.setProperty("--i", i);
  $(".stack").appendChild(chip);
});

// plays every time a section comes into view, resets when it leaves
function watch(element, onEnter, onLeave) {
  let playing = false;
  new IntersectionObserver(([entry]) => {
    if (!playing && entry.intersectionRatio >= 0.4) {
      playing = true;
      element.classList.add("play");
      if (onEnter) onEnter();
    } else if (playing && entry.intersectionRatio < 0.05) {
      playing = false;
      element.classList.remove("play");
      if (onLeave) onLeave();
    }
  }, { threshold: [0, 0.05, 0.4] }).observe(element);
}

let helloTimer, roleTimer;

function typeHello(i) {
  $("#typed").textContent = "Hello".slice(0, i);
  if (i < 5) helloTimer = setTimeout(() => typeHello(i + 1), 250);
}

function typeRole(r, c, deleting) {
  $("#role").textContent = roles[r].slice(0, c);
  let delay = deleting ? 50 : 100;
  if (!deleting && c === roles[r].length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && c === 0) {
    deleting = false;
    r = (r + 1) % roles.length;
  }
  roleTimer = setTimeout(() => typeRole(r, c + (deleting ? -1 : 1), deleting), delay);
}

watch($(".hero"),
  () => typeHello(reduce ? 5 : 0),
  () => clearTimeout(helloTimer));

watch($("#id-card"),
  () => {
    if (reduce) $("#role").textContent = roles[0];
    else roleTimer = setTimeout(() => typeRole(0, 0, false), 2300);
  },
  () => {
    clearTimeout(roleTimer);
    $("#role").textContent = "";
  });

watch($("#skills"));

function toggleNav() {
  const top = $("#skills").getBoundingClientRect().top;
  $(".nav").classList.toggle("show", top <= window.innerHeight * 0.5);
}
window.addEventListener("scroll", toggleNav, { passive: true });
toggleNav();

watch($("#about"));

const projects = [
  {
    name: "NeuroScreen",
    about: "A team-built ML web platform for Parkinson's screening research, using voice and spiral-drawing analysis with explainable AI. Not a diagnostic tool.",
    github: "https://github.com/suranapunam07/parkinson-s_diesease_prediction"
  },
  {
    name: "Job Application Tracker",
    about: "A full-stack app to track applications, interviews and notes, built with FastAPI, PostgreSQL and JavaScript.",
    github: "https://github.com/suranapunam07/job_tracker",
    live: "https://punam-job-application-tracker.netlify.app/"
  },
  {
    name: "COVID-19 Data Analysis",
    about: "An analysis of COVID-19 data to explore trends and patterns.",
    github: "https://github.com/suranapunam07/Covid_data_analysis"
  }
];

const track = $(".track");

projects.forEach((project) => {
  const slide = document.createElement("div");
  slide.className = "slide";
  const live = project.live
    ? `<a class="button" href="${project.live}" target="_blank" rel="noopener">Live demo</a>`
    : "";
  slide.innerHTML = `
    <article class="pcard">
      <h3>${project.name}</h3>
      <p>${project.about}</p>
      <a class="button" href="${project.github}" target="_blank" rel="noopener">GitHub</a>
      ${live}
    </article>`;
  track.appendChild(slide);
  watch(slide);
});

$("#prev").onclick = () => track.scrollBy({ left: -track.clientWidth });
$("#next").onclick = () => track.scrollBy({ left: track.clientWidth });

watch($("#experience"));

watch($("#certifications"));

watch($("#contact"));