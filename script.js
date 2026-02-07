const counters = [
  { id: "stat-institutions", target: 185 },
  { id: "stat-students", target: 675000 },
  { id: "stat-services", target: 42 },
];

const formatNumber = (num) => {
  if (num >= 1000) return num.toLocaleString();
  return String(num);
};

const animateCounters = () => {
  counters.forEach((counter) => {
    const el = document.getElementById(counter.id);
    let current = 0;
    const increment = Math.max(1, Math.floor(counter.target / 120));
    const update = () => {
      current += increment;
      if (current >= counter.target) {
        el.textContent = formatNumber(counter.target);
      } else {
        el.textContent = formatNumber(current);
        requestAnimationFrame(update);
      }
    };
    update();
  });
};

const highlightFeature = (id) => {
  const card = document.getElementById(id);
  if (!card) return;
  card.style.boxShadow = "0 20px 40px rgba(59, 130, 246, 0.18)";
  card.style.transform = "translateY(-6px)";
  setTimeout(() => {
    card.style.boxShadow = "";
    card.style.transform = "";
  }, 1600);
};

document.getElementById("quick-start").addEventListener("click", () => highlightFeature("inst"));
document.getElementById("tour-button").addEventListener("click", () => highlightFeature("stud"));

document.getElementById("login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Demo mode: authentication disabled.");
});

window.addEventListener("load", animateCounters);

// Match the FAQ and Contact card widths to the Research card on wide screens
function syncSectionWidths() {
  const research = document.querySelector('#research .hero-card');
  const faq = document.querySelector('#faq .hero-card');
  const contact = document.querySelector('#contact .hero-card');
  if (!research || !faq || !contact) return;
  const wide = window.matchMedia('(min-width: 1200px)').matches;
  if (wide) {
    // use computed width of research card as the canonical width
    const w = Math.ceil(research.getBoundingClientRect().width);
    faq.style.width = w + 'px';
    contact.style.width = w + 'px';
    faq.style.marginLeft = 'auto';
    faq.style.marginRight = 'auto';
    contact.style.marginLeft = 'auto';
    contact.style.marginRight = 'auto';
  } else {
    // reset to responsive defaults on smaller screens
    faq.style.width = '';
    contact.style.width = '';
    faq.style.marginLeft = '';
    faq.style.marginRight = '';
    contact.style.marginLeft = '';
    contact.style.marginRight = '';
  }
}

let resizeTimer = null;
window.addEventListener('load', syncSectionWidths);
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(syncSectionWidths, 120);
});

/* Theme toggle: persist preference and apply on load ( checkbox sliding switch ) */
const themeCheckbox = document.getElementById('theme-toggle-checkbox');
function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeCheckbox) themeCheckbox.checked = true;
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeCheckbox) themeCheckbox.checked = false;
  }
}

function initTheme() {
  const stored = localStorage.getItem('site-theme');
  if (stored) {
    applyTheme(stored);
    return;
  }
  // default to user's system preference
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

if (themeCheckbox) {
  themeCheckbox.addEventListener('change', () => {
    const next = themeCheckbox.checked ? 'dark' : 'light';
    applyTheme(next);
    localStorage.setItem('site-theme', next);
  });
}

window.addEventListener('load', initTheme);
