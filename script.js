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

// changing headline
const headlines = ["Let's work together!", "Let's connect", "Let's build something meaningful together"];
let headTimer;

function showHeadline(n) {
  const el = $("#headline");
  el.textContent = headlines[n];
  el.classList.remove("swap");
  void el.offsetWidth; // restarts the animation
  el.classList.add("swap");
  if (!reduce) headTimer = setTimeout(() => showHeadline((n + 1) % headlines.length), 2500);
}

watch($("#contact"), () => showHeadline(0), () => clearTimeout(headTimer));

// custom cursor and click sparkles
function make(className, x, y) {
  const el = document.createElement("span");
  el.className = className;
  el.style.left = x + "px";
  el.style.top = y + "px";
  document.body.appendChild(el);
  return el;
}

if (!reduce) {
  if (window.matchMedia("(pointer: fine)").matches) {
    document.documentElement.classList.add("custom-cursor");
    const dot = make("dot", -50, -50);
    const ring = make("ring", -50, -50);
    dot.style.left = dot.style.top = ring.style.left = ring.style.top = "0px";
    dot.style.translate = ring.style.translate = "-50px -50px";

    document.addEventListener("pointermove", (e) => {
      dot.style.translate = ring.style.translate = `${e.clientX}px ${e.clientY}px`;
    });
    document.addEventListener("pointerover", (e) => {
      ring.classList.toggle("big", !!e.target.closest("a, button"));
    });
  }

  document.addEventListener("pointerdown", (e) => {
    const ripple = make("ripple", e.clientX, e.clientY);
    ripple.onanimationend = () => ripple.remove();

    for (let i = 0; i < 10; i++) {
      const star = make("star", e.clientX, e.clientY);
      const angle = (i / 10) * Math.PI * 2;
      star.textContent = i % 2 ? "✦" : "★";
      star.style.color = ["#c65d46", "#e9a23b", "#6f8fcf"][i % 3];
      star.style.setProperty("--x", Math.cos(angle) * 70 + "px");
      star.style.setProperty("--y", Math.sin(angle) * 70 + "px");
      star.onanimationend = () => star.remove();
    }
  });
}

watch($("#activity"));

fetch("https://api.github.com/users/suranapunam07/repos?sort=updated&per_page=20")
  .then((res) => {
    if (!res.ok) throw new Error(res.status);
    return res.json();
  })
  .then((repos) => {
    const grid = $(".repo-grid");
    grid.textContent = "";
    repos.filter((repo) => !repo.fork).slice(0, 6).forEach((repo) => {
      const card = document.createElement("a");
      card.className = "repo";
      card.href = repo.html_url;
      card.target = "_blank";
      const name = document.createElement("h3");
      name.textContent = repo.name;
      const info = document.createElement("p");
      info.textContent = repo.language || "Repository";
      card.append(name, info);
      grid.appendChild(card);
    });
  })
  .catch(() => {
    $(".repo-grid").textContent = "See my repositories on GitHub: github.com/suranapunam07";
  });

  const stats = { views: null, commits: null };

function countUp(id) {
  const target = stats[id];
  if (target === null) return;
  const start = performance.now();
  function step(now) {
    const progress = reduce ? 1 : Math.min(Math.max((now - start) / 1500, 0), 1);
    $("#" + id).textContent = Math.round(target * progress).toLocaleString("en-IN");
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function loadStat(id, url, field) {
  fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(res.status);
      return res.json();
    })
    .then((data) => {
      stats[id] = data[field];
      countUp(id);
    })
    .catch(() => console.log("Could not load " + id));
}

// count one view per browser tab session, and none while testing on your laptop
const local = ["localhost", "127.0.0.1", ""].includes(location.hostname);
let seen = false;
try {
  seen = sessionStorage.getItem("seen") === "yes";
  sessionStorage.setItem("seen", "yes");
} catch (e) {}

const action = local || seen ? "get" : "hit";
loadStat("views", `https://abacus.jasoncameron.dev/${action}/punam-surana-portfolio/views`, "value");
loadStat("commits", "https://api.github.com/search/commits?q=author:suranapunam07", "total_count");

watch($("#activity"), () => {
  countUp("views");
  countUp("commits");
});

const menu = $(".menu");

function setMenu(open) {
  $(".nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "✕" : "☰";
}

menu.addEventListener("click", () => setMenu(!$(".nav").classList.contains("open")));
$(".links").addEventListener("click", () => setMenu(false));