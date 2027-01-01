(function () {
  "use strict";

  const form = document.querySelector("#contact-form");
  if (!form) return;

  const loadingMessage = form.querySelector(".loading");
  const errorMessage = form.querySelector(".error-message");
  const sentMessage = form.querySelector(".sent-message");
  const submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    loadingMessage.classList.add("d-block");
    errorMessage.classList.remove("d-block");
    sentMessage.classList.remove("d-block");
    submitButton.disabled = true;

    try {
      const response = await fetch("https://formsubmit.co/ajax/eduction.adjana@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const result = await response.json();

      if (!response.ok || (result.success !== true && result.success !== "true")) {
        throw new Error(result.message || "Form submission failed.");
      }

      sentMessage.classList.add("d-block");
      form.reset();
    } catch (error) {
      errorMessage.textContent = "L'envoi a échoué. Vérifiez votre connexion et réessayez.";
      errorMessage.classList.add("d-block");
    } finally {
      loadingMessage.classList.remove("d-block");
      submitButton.disabled = false;
    }
  });
})();
