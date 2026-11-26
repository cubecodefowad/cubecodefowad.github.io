// Header behaviour: the hairline appears once the page moves, the current
// section is marked in the primary nav, and the mobile panel closes itself when
// a destination is chosen, Escape is pressed, or the page is clicked elsewhere.
export default function initNav() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const syncHeader = () => {
    header.classList.toggle("is-stuck", window.scrollY > 8);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  const mobileMenu = document.querySelector(".mobile-nav");
  if (mobileMenu) {
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.open = false;
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") mobileMenu.open = false;
    });

    document.addEventListener("click", (event) => {
      if (mobileMenu.open && !mobileMenu.contains(event.target)) {
        mobileMenu.open = false;
      }
    });
  }

  const sections = Array.from(
    document.querySelectorAll(".site-nav__link[href^='#']")
  )
    .map((link) => {
      const section = document.querySelector(link.getAttribute("href"));
      return section ? { link, section } : null;
    })
    .filter(Boolean);
  if (!sections.length) return;

  // The section crossing the reading line is the current one. Reading positions
  // rather than listening for enter events means the marker also clears when the
  // visitor scrolls back above the first tracked section.
  let frame = 0;
  const markCurrent = () => {
    frame = 0;
    const line = window.innerHeight * 0.45;
    let currentId = null;

    for (const { section } of sections) {
      const box = section.getBoundingClientRect();
      if (box.top <= line && box.bottom > line) {
        currentId = section.id;
        break;
      }
    }

    for (const { link, section } of sections) {
      if (section.id === currentId) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  };

  const queueMark = () => {
    if (!frame) frame = requestAnimationFrame(markCurrent);
  };

  markCurrent();
  window.addEventListener("scroll", queueMark, { passive: true });
  window.addEventListener("resize", queueMark);
}
