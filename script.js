document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".container");
  const switchButtons = document.querySelectorAll(".switch-form");

  // Loop through both "Sign Up" and "Login" switch links
  switchButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Toggle classes to look for in your CSS
      if (container.classList.contains("active-login")) {
        container.classList.remove("active-login");
        container.classList.add("active-signup");
      } else {
        container.classList.remove("active-signup");
        container.classList.add("active-login");
      }
    });
  });

  // Optional: Prevent page reload on form submission for testing
  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      console.log(`${form.parentElement.classList[1]} form submitted!`);
    });
  });
});