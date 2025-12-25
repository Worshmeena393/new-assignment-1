// ---------- Helper functions ----------

// Create or show error message
function showError(inputElement, message) {
  let errorElement = inputElement.parentElement.querySelector(".error");

  if (!errorElement) {
    errorElement = document.createElement("small");
    errorElement.className = "error text-danger";
    inputElement.parentElement.appendChild(errorElement);
  }

  errorElement.textContent = message;
}

// Clear error message
function clearError(inputElement) {
  const errorElement = inputElement.parentElement.querySelector(".error");
  if (errorElement) {
    errorElement.textContent = "";
  }
}

// Create or show success message
function showSuccess(formElement, message) {
  let successElement = formElement.querySelector(".success");

  if (!successElement) {
    successElement = document.createElement("div");
    successElement.className = "success alert alert-success mt-3";
    formElement.appendChild(successElement);
  }

  successElement.textContent = message;
}

// Clear success message
function clearSuccess(formElement) {
  const successElement = formElement.querySelector(".success");
  if (successElement) {
    successElement.remove();
  }
}

// ---------- Signup form validation ----------
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearSuccess(signupForm);

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");

    let valid = true;

    // Name validation
    if (nameInput.value.trim() === "") {
      showError(nameInput, "Name is required.");
      valid = false;
    } else {
      clearError(nameInput);
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === "") {
      showError(emailInput, "Email is required.");
      valid = false;
    } else if (!emailPattern.test(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      valid = false;
    } else {
      clearError(emailInput);
    }

    if (valid) {
      showSuccess(signupForm, "Registration submitted successfully!");
      signupForm.reset();
    }
  });
}

// ---------- Contact form validation ----------
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearSuccess(contactForm);

    const messageInput = document.getElementById("message");

    if (messageInput.value.trim().length < 10) {
      showError(messageInput, "Message must be at least 10 characters long.");
    } else {
      clearError(messageInput);
      showSuccess(contactForm, "Message sent successfully!");
      contactForm.reset();
    }
  });
}
