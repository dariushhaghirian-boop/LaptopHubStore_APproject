const form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const FormUserNotify = document.getElementById("FormUserNotify");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  if (nameInput.value.trim() === "") {
    FormUserNotify.textContent = "Vul alles in rood!";
    FormUserNotify.style.color = "Yellow";
    nameInput.style.border = "2px solid red";
  } else {
    FormUserNotify.textContent = "Bedankt voor je bericht!";
    FormUserNotify.style.color = "greenyellow";
  }
  //доделать имейл
  //доделать колор рисет

  if (messageInput.value.trim() === "") {
    FormUserNotify.textContent = "Vul alles in rood!";
    FormUserNotify.style.color = "Yellow";
    messageInput.style.border = "2px solid red";
  } else {
    FormUserNotify.textContent = "Bedankt voor je bericht!";
    FormUserNotify.style.color = "greenyellow";
  }
});
