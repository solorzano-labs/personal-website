const emailButton = document.getElementById("email-btn");
const emailOutput = document.getElementById("email-output");

let isEmailShown = false;

// Reversed Base64 payload decoded only on user interaction
const encodedEmail = "bW9jLmxpYW1nQDUzM3NoYWlhc2k=";

emailButton.addEventListener("click", () => {
    if (!isEmailShown) {
        emailOutput.textContent = atob(encodedEmail).split("").reverse().join("");
        isEmailShown = true;
    } else {
        emailOutput.textContent = "";
        isEmailShown = false;
    }
});
