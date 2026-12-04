(function () {
  "use strict";

  const root = document.documentElement;
  const sections = document.querySelectorAll("main section");
  const navLinks = document.querySelectorAll(".nav-links a");
  const navLinksContainer = document.getElementById("navLinks");
  const navToggle = document.getElementById("navToggle");
  const progressBar = document.getElementById("progress");
  const backToTop = document.getElementById("backToTop");
  const themeToggle = document.getElementById("themeToggle");
  const demoOutput = document.getElementById("demoOutput");
  const demoButtons = document.querySelectorAll("[data-demo-action]");
  const copyBtn = document.getElementById("copyCodeBtn");
  const codeBlock = document.getElementById("codeBlock");
  const contactForm = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const formMessage = document.getElementById("formMessage");
  const srAnnouncer = document.getElementById("srAnnouncer");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ================= COUNTER ANIMATION ================= */
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    const counters = document.querySelectorAll(".stat-number");
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-target"), 10);
      if (Number.isNaN(target)) return;

      if (prefersReducedMotion.matches) {
        counter.textContent = String(target);
        return;
      }

      const duration = 1400;
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        counter.textContent = String(Math.round(target * progress));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    });
  }

  /* ================= SECTION REVEAL ================= */
  function revealSection(section) {
    if (!section.classList.contains("visible")) {
      section.classList.add("visible");
    }
    if (section.id === "stats") {
      animateCounters();
    }
  }

  function revealVisibleOrPassedSections() {
    const viewportBottom = window.scrollY + window.innerHeight;
    sections.forEach((section) => {
      if (section.offsetTop <= viewportBottom - 20) {
        revealSection(section);
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealSection(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));
  } else {
    sections.forEach(revealSection);
  }

  revealVisibleOrPassedSections();
  window.addEventListener("hashchange", () => {
    requestAnimationFrame(revealVisibleOrPassedSections);
  });

  /* ================= UNIFIED SCROLL HANDLER ================= */
  let scrollTicking = false;

  function updateOnScroll() {
    const doc = document.documentElement;
    const scrollable = doc.scrollHeight - doc.clientHeight;
    const scrollPercent = scrollable > 0 ? Math.min(100, Math.max(0, (doc.scrollTop / scrollable) * 100)) : 0;

    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
      progressBar.setAttribute("aria-valuenow", String(Math.round(scrollPercent)));
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", window.scrollY > 500);
    }

    let currentId = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    });

    if (scrollable > 0 && window.scrollY + window.innerHeight >= doc.scrollHeight - 10 && sections.length > 0) {
      currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const targetHref = link.getAttribute("href");
      link.classList.toggle("active", Boolean(currentId) && targetHref === `#${currentId}`);
    });

    revealVisibleOrPassedSections();
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateOnScroll);
        scrollTicking = true;
      }
    },
    { passive: true }
  );

  updateOnScroll();

  /* ================= MOBILE NAVIGATION ================= */
  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinksContainer.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinksContainer.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinksContainer.classList.contains("is-open")) {
        navLinksContainer.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  /* ================= THEME TOGGLE ================= */
  function applyTheme(theme, announce) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }

    if (themeToggle) {
      const nextTheme = theme === "dark" ? "light" : "dark";
      themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
      themeToggle.setAttribute("aria-pressed", String(theme === "light"));
    }

    if (announce && srAnnouncer) {
      srAnnouncer.textContent = `Theme changed to ${theme} mode`;
    }
  }

  let initialTheme = "dark";
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      initialTheme = saved;
    }
  } catch (_) {
    initialTheme = "dark";
  }
  applyTheme(initialTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  /* ================= BACK TO TOP ================= */
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
      });
    });
  }

  /* ================= INTERACTIVE DEMO ================= */
  const defaultDemoMessage = "Click a button above to run an example.";

  function updateDemoOutput(message) {
    if (!demoOutput) return;
    if (prefersReducedMotion.matches) {
      demoOutput.textContent = message;
      return;
    }

    demoOutput.style.transform = "scale(0.97)";
    window.setTimeout(() => {
      demoOutput.textContent = message;
      demoOutput.style.transform = "scale(1)";
    }, 120);
  }

  demoButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.getAttribute("data-demo-action");
      if (action === "greeting") {
        updateDemoOutput("Hello! Welcome to the interactive demo.");
      } else if (action === "time") {
        updateDemoOutput(`Current time: ${new Date().toLocaleTimeString()}`);
      } else if (action === "random") {
        const value = Math.floor(Math.random() * 1000);
        updateDemoOutput(`Random number: ${value}`);
      } else if (action === "clear") {
        updateDemoOutput(defaultDemoMessage);
      }
    });
  });

  /* ================= CODE COPY ================= */
  if (copyBtn && codeBlock) {
    const showCopiedFeedback = () => {
      copyBtn.textContent = "Copied!";
      copyBtn.classList.add("copied");
      window.setTimeout(() => {
        copyBtn.textContent = "Copy Code";
        copyBtn.classList.remove("copied");
      }, 2000);
    };

    const fallbackCopyText = (text) => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.className = "sr-only";
      document.body.appendChild(textarea);
      textarea.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (_) {
        copied = false;
      }
      document.body.removeChild(textarea);
      return copied;
    };

    copyBtn.addEventListener("click", () => {
      const text = codeBlock.textContent || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(showCopiedFeedback)
          .catch(() => {
            if (fallbackCopyText(text)) {
              showCopiedFeedback();
            }
          });
      } else if (fallbackCopyText(text)) {
        showCopiedFeedback();
      }
    });
  }

  /* ================= CONTACT FORM ================= */
  if (contactForm && submitBtn && formMessage) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending";
      const spinner = document.createElement("span");
      spinner.className = "spinner";
      spinner.setAttribute("aria-hidden", "true");
      submitBtn.appendChild(spinner);

      formMessage.className = "form-message";
      formMessage.textContent = "";

      window.setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";

        formMessage.textContent = "Thank you! Your message has been sent successfully.";
        formMessage.className = "form-message is-visible success";
        contactForm.reset();

        window.setTimeout(() => {
          formMessage.className = "form-message";
          formMessage.textContent = "";
        }, 5000);
      }, 1500);
    });
  }

  /* ================= PERFORMANCE MARK ================= */
  window.addEventListener("load", () => {
    if (window.performance && typeof window.performance.mark === "function") {
      window.performance.mark("app-interactive");
    }
  });
})();
