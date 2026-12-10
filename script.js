
const appointmentForm = document.getElementById("appointmentForm");

const message = document.getElementById("message");

const dateInput = document.getElementById("date");

// Disable past dates
const today = new Date();

const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dateInput.min = `${year}-${month}-${day}`;

// Appointment Form
appointmentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const doctor = document.getElementById("doctor").value;
    const date = dateInput.value;

    if (!name || !email || !phone || !doctor || !date) {
        message.textContent = "Please fill all fields.";
        return;
    }

    if (date < dateInput.min) {
        message.textContent = "Please select a valid future date.";
        return;
    }

    message.textContent =
        "Thank you, " + name +
        "! Your demo appointment request has been submitted.";

    appointmentForm.reset();

});
