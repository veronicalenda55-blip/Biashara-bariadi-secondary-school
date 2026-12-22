const menuBtn = document.getElementById("menuBtn");
const primaryNav = document.getElementById("primaryNav");
const scrollProgress = document.getElementById("scrollProgress");
const navLinks = primaryNav ? [...primaryNav.querySelectorAll("a")] : [];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (menuBtn && primaryNav) {
  menuBtn.addEventListener("click", () => {
    const open = primaryNav.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  if (scrollProgress) {
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    scrollProgress.style.width = `${pct}%`;
  }

  let currentId = sections[0]?.id || "";
  for (const section of sections) {
    if (scrollTop >= section.offsetTop - 130) {
      currentId = section.id;
    }
  }

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
  });
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();
