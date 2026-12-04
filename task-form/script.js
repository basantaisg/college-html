const passwordInput = document.getElementById("password");
const toggleBtn = document.getElementById("togglePass");

toggleBtn.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
});
