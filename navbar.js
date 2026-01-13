document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const floatingMenu = document.getElementById("floatingMenu");
  const floatingLinks = document.getElementById("floatingLinks");
  const dots = document.querySelector(".dots");

  let isFloatingVisible = false;

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Show floating menu ONLY after stable scroll
    if (scrollY > 180 && !isFloatingVisible) {
      header.style.display = "none";
      floatingMenu.style.display = "block";
      isFloatingVisible = true;
    }

    // Hide floating menu ONLY when near top
    if (scrollY < 80 && isFloatingVisible) {
      header.style.display = "block";
      floatingMenu.style.display = "none";
      floatingLinks.style.display = "none";
      isFloatingVisible = false;
    }
  });

  // Toggle menu
  if (dots) {
    dots.addEventListener("click", () => {
      floatingLinks.style.display =
        floatingLinks.style.display === "block" ? "none" : "block";
    });
  }

  // Close on link click
  document.querySelectorAll(".floating-links a").forEach(link => {
    link.addEventListener("click", () => {
      floatingLinks.style.display = "none";
    });
  });
});
