const form = document.getElementById("contactForm");
const FormUserNotify = document.getElementById("FormUserNotify");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  nameInput.style.border = "";
  emailInput.style.border = "";
  messageInput.style.border = "";
  FormUserNotify.textContent = "";

  let error = false;

  if (nameInput.value.trim() === "") {
    nameInput.style.border = "2px solid red";
    error = true;
  }

  if (emailInput.value.trim() === "" || !emailInput.value.includes("@")) {
    emailInput.style.border = "2px solid red";
    error = true;
  }

  if (messageInput.value.trim() === "") {
    messageInput.style.border = "2px solid red";
    error = true;
  }

  if (error === true) {
    FormUserNotify.textContent = "Vul alles correct in!";
    FormUserNotify.style.color = "yellow";
  } else {
    FormUserNotify.textContent = "Bedankt voor je bericht!";
    FormUserNotify.style.color = "greenyellow";
  }
});
