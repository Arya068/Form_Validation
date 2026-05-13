const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const countryCode = document.getElementById("countryCode");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

const formMessage = document.getElementById("formMessage");
const responseBox = document.getElementById("responseBox");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const message = messageInput.value.trim();

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    const fullPhoneNumber = countryCode.value + phone;

    // Empty field validation
    if(name === "" || email === "" || phone === "" || message === "") {

        formMessage.style.color = "red";
        formMessage.textContent = "Please fill all fields.";

    }

    // Email validation
    else if(!email.match(emailPattern)) {

        formMessage.style.color = "red";
        formMessage.textContent = "Enter a valid email.";

    }

    // Success
    else {

        window.location.href = "success.html";
       }

});