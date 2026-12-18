// Login Form Validation

function validateLogin() {
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (email === "" || password.trim() === "") {
        alert("Please fill in all fields!");
        return false;
    }

    if (email !== "besan.test@gmail.com" || password !== "Azhar1234") {
        alert("Invalid email or password!");
        return false;
    }

    alert("Login form submitted successfully!");

    window.location.href = "dashboard.html";

    return false;
}

// Register Form Validation

function validateRegister() {
    let name = document.getElementById("fullName").value.trim();
    let email = document.getElementById("registerEmail").value.trim();
    let password = document.getElementById("registerPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (
        name === "" ||
        email === "" ||
        password.trim() === "" ||
        confirmPassword.trim() === ""
    ) {
        alert("Please fill in all fields!");
        return false;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return false;
    }

    alert("Registration form submitted successfully!");

    window.location.href = "login.html";

    return false;
}
