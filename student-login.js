document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector(".login-form");

  if (loginForm) {
    loginForm.addEventListener("submit", e => {
      e.preventDefault();

      alert("Login system will be enabled soon.");
      loginForm.reset();
    });
  }
});
