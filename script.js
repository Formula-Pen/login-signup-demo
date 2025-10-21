document.addEventListener("DOMContentLoaded", () => {
  // Reusable function for password toggle and strength checker
  function setupPasswordField(inputId, toggleId, strengthId) {
    const inputField = document.getElementById(inputId);
    const toggleBtn = document.getElementById(toggleId);
    const strengthDisplay = document.getElementById(strengthId);

    if (!inputField || !toggleBtn || !strengthDisplay) return;

    // Toggle visibility
    let isVisible = false;
    toggleBtn.addEventListener("click", () => {
      isVisible = !isVisible;
      inputField.setAttribute("type", isVisible ? "text" : "password");
      toggleBtn.textContent = isVisible ? "🙈" : "👁️";
    });

    // Password strength checker
    inputField.addEventListener("input", () => {
      const password = inputField.value.trim();
      const strength = checkPasswordStrength(password);

      if (!password) {
        strengthDisplay.textContent = "";
        inputField.classList.remove("weak-glow");
        return;
      }

      strengthDisplay.textContent = `Strength: ${strength.label}`;
      strengthDisplay.className = `strength-text ${strength.class}`;

      if (strength.label === "Weak") {
        inputField.classList.add("weak-glow");
        setTimeout(() => inputField.classList.remove("weak-glow"), 400);
      } else {
        inputField.classList.remove("weak-glow");
      }
    });
  }

  // Function to check password strength
  function checkPasswordStrength(password) {
    let score = 0;
    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    if (password.length >= 12) score++; // bonus for long passwords

    if (score <= 1) return { label: "Weak", class: "weak" };
    if (score <= 3) return { label: "Medium", class: "medium" };
    return { label: "Strong", class: "strong" };
  }

  // Initialize both login and signup password fields
  setupPasswordField("password", "togglePassword", "password-strength"); // Login
  setupPasswordField("signup-password", "toggleSignupPassword", "signup-password-strength"); // Signup
});
