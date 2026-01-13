// =========================
// PAGE LOAD FADE-IN
// =========================

window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});

// =========================
// ABOUT SECTION REVEAL
// =========================

document.addEventListener("DOMContentLoaded", () => {
  const aboutSection = document.querySelector(".about-section");

  if (aboutSection) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            aboutSection.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(aboutSection);
  }
});

// =========================
// CONTACT FORM FEEDBACK
// =========================

document.addEventListener("DOMContentLoaded", () => {
  const messageForm = document.querySelector(".message-form");

  if (messageForm) {
    messageForm.addEventListener("submit", e => {
      e.preventDefault();
      alert("Thank you! Your message has been sent.");
      messageForm.reset();
    });
  }
});
