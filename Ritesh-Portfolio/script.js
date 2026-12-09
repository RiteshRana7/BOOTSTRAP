/* =========================================================
   Ritesh Rana Portfolio - JavaScript
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("mainNav");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll("#navMenu .nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const backToTop = document.getElementById("backToTop");

  /* ---- Dynamic copyright year ---- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---- Close mobile menu after clicking a nav link ---- */
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

  /* ---- Navbar background, active link and back-to-top on scroll ---- */
  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("scrolled", y > 40);
    backToTop.classList.toggle("show", y > 500);

    // Active link: the last section whose top has passed the navbar
    let current = sections[0].id;
    sections.forEach((s) => {
      if (y + 120 >= s.offsetTop) current = s.id;
    });
    // Highlight Contact when the page bottom is reached
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
      current = sections[sections.length - 1].id;
    }
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Back to top (smooth scrolling for anchors is handled in CSS) ---- */
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* ---- Scroll reveal animation ---- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---- Contact form validation ---- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(id, msg) {
    const input = document.getElementById(id);
    document.getElementById(id + "Error").textContent = msg;
    input.classList.toggle("is-invalid", Boolean(msg));
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    return !msg;
  }

  function validate() {
    const v = (id) => document.getElementById(id).value.trim();
    const results = [
      setError("name", v("name").length < 2 ? "Enter your name (at least 2 characters)." : ""),
      setError("email", !emailPattern.test(v("email")) ? "Enter a valid email address, like name@example.com." : ""),
      setError("subject", v("subject").length < 3 ? "Enter a subject (at least 3 characters)." : ""),
      setError("message", v("message").length < 10 ? "Write a message of at least 10 characters." : ""),
    ];
    return results.every(Boolean);
  }

  // Clear an error as soon as the visitor edits the field
  ["name", "email", "subject", "message"].forEach((id) =>
    document.getElementById(id).addEventListener("input", () => setError(id, ""))
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.className = "mt-3";
    if (!validate()) {
      status.textContent = "Please fix the highlighted fields and try again.";
      return;
    }
    // No backend: open the visitor's email app with the message pre-filled.
    const v = (id) => document.getElementById(id).value.trim();
    const body = `Name: ${v("name")}\nEmail: ${v("email")}\n\n${v("message")}`;
    window.location.href =
      "mailto:ritesh.rana19819@gmail.com?subject=" + encodeURIComponent(v("subject")) +
      "&body=" + encodeURIComponent(body);
    status.textContent = "Thanks! Your email app should open with the message ready to send.";
    status.classList.add("success");
    form.reset();
  });
});
