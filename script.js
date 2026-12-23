const placeType = document.getElementById("type");
const otherBox = document.getElementById("otherBox");
const otherInput = document.getElementById("other");

const scriptURL = "https://script.google.com/macros/s/AKfycbycJic4K8NOusm9sALEDuD1dvB0y0t2EioMnnEaoScnzdyGUL0e_-wrYDCs15LrhUb1Kw/exec";

// Show the Other field when selected
placeType.addEventListener("change", function () {
  const isOther = this.value === "Other";
  otherBox.hidden = !isOther;
  otherInput.required = isOther;
});

// Send form data to Google Sheets
document.getElementById("placeForm").addEventListener("submit", async function (event) {
  event.preventDefault();

  const form = this;
  const message = document.getElementById("message");
  const submitButton = form.querySelector('button[type="submit"]');

  submitButton.disabled = true;
  submitButton.textContent = "SENDING...";

  const formData = new FormData(form);
  const data = new URLSearchParams();

  for (const [key, value] of formData.entries()) {
    data.append(key, value);
  }

  try {
    await fetch(scriptURL, {
      method: "POST",
      mode: "no-cors",
      body: data
    });

    message.textContent = "Thank you! Your recommendation has been submitted.";
    form.reset();
    otherBox.hidden = true;
    otherInput.required = false;

  } catch (error) {
    message.textContent = "Something went wrong. Please try again.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "SUBMIT YOUR PLACE";
  }
});