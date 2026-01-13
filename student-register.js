document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.querySelector(".register-form");

  if (registerForm) {
    registerForm.addEventListener("submit", e => {
      e.preventDefault();

      alert(
        "Registration submitted successfully.\nAdmin will contact you after approval."
      );

      registerForm.reset();
    });
  }
});
