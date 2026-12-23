const passwordInput = document.querySelector("#password");
const toggleBtn = document.querySelector("#toggle-btn");
const icon = toggleBtn.querySelector("img"); 

toggleBtn.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    icon.src = "eye-off.svg"; 
  } else {
    passwordInput.type = "password";
    icon.src = "eye.svg";
  }
});