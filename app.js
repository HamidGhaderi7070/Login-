
const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        togglePassword.textContent = "🙈";
        togglePassword.title = "Hide Password";
    } else {
        password.type = "password";
        togglePassword.textContent = "👁";
        togglePassword.title = "Show Password";
    }

});

document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Login button clicked!");

});
