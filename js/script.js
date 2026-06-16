
const form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let subject = document.getElementById("subject").value.trim();
        let message = document.getElementById("message").value.trim();

        let nameError = document.getElementById("nameError");
        let emailError = document.getElementById("emailError");
        let subjectError = document.getElementById("subjectError");
        let messageError = document.getElementById("messageError");
        let successMessage = document.getElementById("successMessage");

        nameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";
        successMessage.style.display = "none";

        let isValid = true;

        if (name === "") {
            nameError.textContent = "Please enter your full name.";
            isValid = false;
        }

        if (email === "") {
            emailError.textContent = "Please enter your email address.";
            isValid = false;
        } else if (!email.includes("@")) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        if (subject === "") {
            subjectError.textContent = "Please enter a subject.";
            isValid = false;
        }

        if (message === "") {
            messageError.textContent = "Please enter your message.";
            isValid = false;
        }

        if (isValid) {
            successMessage.style.display = "block";
            form.reset();
        }
    });
}
