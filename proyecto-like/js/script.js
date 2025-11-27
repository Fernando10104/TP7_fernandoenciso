/* script.js
   - Controla hamburger + mobile menu
   - Controla dropdown (hover desktop / click mobile)
   - Controla like buttons (sessionStorage por pestaña)
*/

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------- Hamburger / Mobile menu ---------------- */
  const hamb = document.getElementById("hamb");
  const mobileMenu = document.getElementById("mobileMenu");

  if (hamb && mobileMenu) {
    hamb.addEventListener("click", (e) => {
      const isShown = mobileMenu.style.display === "block";
      if (isShown) {
        mobileMenu.style.display = "none";
        mobileMenu.setAttribute("aria-hidden", "true");
        hamb.setAttribute("aria-expanded", "false");
      } else {
        mobileMenu.style.display = "block";
        mobileMenu.setAttribute("aria-hidden", "false");
        hamb.setAttribute("aria-expanded", "true");
      }
    });

    // click fuera para cerrar
    document.addEventListener("click", (e) => {
      if (!mobileMenu.contains(e.target) && !hamb.contains(e.target)) {
        mobileMenu.style.display = "none";
        mobileMenu.setAttribute("aria-hidden", "true");
        hamb.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* -------------- Dropdown: click en móvil, hover en desktop -------------- */
  // toggles are buttons with class .dropdown-toggle inside .dropdown
  const dropdownToggles = document.querySelectorAll(".dropdown .dropdown-toggle");

  dropdownToggles.forEach(toggle => {
    const parent = toggle.closest(".dropdown");
    const panel = parent.querySelector(".drop");

    // Prevent double-binding if panel missing
    if (!panel) return;

    // Click handler: only act on small screens (mobile)
    toggle.addEventListener("click", (e) => {
      if (window.matchMedia("(max-width:700px)").matches) {
        const opened = panel.classList.contains("open");
        // close other open panels
        document.querySelectorAll(".drop.open").forEach(d => {
          if (d !== panel) d.classList.remove("open");
        });
        if (opened) {
          panel.classList.remove("open");
          panel.setAttribute("aria-hidden", "true");
          toggle.setAttribute("aria-expanded", "false");
        } else {
          panel.classList.add("open");
          panel.setAttribute("aria-hidden", "false");
          toggle.setAttribute("aria-expanded", "true");
        }
      }
    });
  });

  // close mobile dropdown if click outside
  document.addEventListener("click", (e) => {
    if (e.target.closest(".dropdown")) return;
    document.querySelectorAll(".drop.open").forEach(d => d.classList.remove("open"));
    document.querySelectorAll(".dropdown .dropdown-toggle").forEach(t => t.setAttribute("aria-expanded", "false"));
  });

  /* -------------- Likes (sessionStorage per pestaña) -------------- */
  const likeButtons = Array.from(document.querySelectorAll(".like-btn"));

  likeButtons.forEach(btn => {
    const id = btn.dataset.id;
    if (!id) return;

    // load state from sessionStorage
    const stored = sessionStorage.getItem("like:" + id);
    let state = { count: 0, liked: false };
    if (stored) {
      try { state = JSON.parse(stored); } catch(e) { state = { count:0, liked:false }; }
    }

    const span = btn.querySelector(".count");
    if (span) span.textContent = state.count;
    btn.setAttribute("aria-pressed", state.liked ? "true" : "false");

    btn.addEventListener("click", () => {
      state.liked = !state.liked;
      state.count = Math.max(0, state.count + (state.liked ? 1 : -1));
      if (span) span.textContent = state.count;
      btn.setAttribute("aria-pressed", state.liked ? "true" : "false");

      // tiny heart animation
      const heart = btn.querySelector(".heart");
      if (heart) {
        heart.style.transform = "scale(1.12)";
        setTimeout(() => heart.style.transform = "", 140);
      }

      // save
      sessionStorage.setItem("like:" + id, JSON.stringify(state));
    });
  });

});
