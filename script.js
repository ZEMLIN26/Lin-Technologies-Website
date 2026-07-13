/* =========================================================
   LIN TECHNOLOGIES — shared site script
   ========================================================= */

/* -----------------------------------------------------------
   EmailJS configuration
   -----------------------------------------------------------
   1. Create a free account at https://www.emailjs.com
   2. Add an Email Service (e.g. connect your Gmail account)
   3. Create an Email Template with these variable names:
        {{from_name}}  {{from_email}}  {{phone}}  {{location}}  {{message}}
      Set the template's "To Email" to: mark595795213@gmail.com
   4. Copy your Public Key, Service ID, and Template ID below.
   See README.md for full step-by-step instructions.
------------------------------------------------------------ */
const EMAILJS_PUBLIC_KEY  = "dnlE3Nj1jiBTVuATS";   // e.g. "AbCdEfGhIjKlMnOp"
const EMAILJS_SERVICE_ID  = "service_r3qibvi";   // e.g. "service_abc1234"
const EMAILJS_TEMPLATE_ID = "template_jutb7nd";  // e.g. "template_xyz9876"

// Initialize EmailJS if the SDK and a real public key are present
if (typeof emailjs !== "undefined" && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

/* ---------------- Intake form submission ---------------- */
const intakeForm = document.getElementById("intake-form");

if (intakeForm) {
  intakeForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const submitBtn = document.getElementById("submit-btn");
    const status = document.getElementById("form-status");

    if (EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY") {
      status.className = "form-status error";
      status.textContent =
        "Email is not configured yet. Add your EmailJS keys in script.js (see README.md).";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    status.className = "form-status loading";
    status.textContent = "Sending your request...";

    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, intakeForm)
      .then(function () {
        window.location.href = "thank-you.html";
      })
      .catch(function (error) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Request";
        status.className = "form-status error";
        status.textContent =
          "Something went wrong sending your request. Please try again, or email mark595795213@gmail.com directly.";
        console.error("EmailJS error:", error);
      });
  });
}
