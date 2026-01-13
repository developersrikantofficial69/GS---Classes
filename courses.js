/* ===============================
   COURSES PAGE UI HANDLER
================================ */

document.addEventListener("DOMContentLoaded", () => {
  const applyButtons = document.querySelectorAll(".apply-btn");

  if (applyButtons.length > 0) {
    applyButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        alert("Please login to apply for this course.");
        // Future flow:
        // 1. Check authentication
        // 2. Apply for course
        // 3. Send request to admin
      });
    });
  }
});
