





// Toggle between login and signup forms
document.getElementById("show-signup").addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById("login-form").classList.add('hidden');
    document.getElementById("signup-form").classList.remove('hidden');
    document.getElementById("login-form").classList.remove('transX');
    document.getElementById("signup-form").classList.add('transX');

});

document.getElementById("show-login").addEventListener('click', function (event) {
    event.preventDefault();
    document.getElementById("signup-form").classList.add('hidden');
    document.getElementById("login-form").classList.remove('hidden');
    document.getElementById("signup-form").classList.remove('transX');
    document.getElementById("login-form").classList.add('transX');
});


// Form Submission & Validation
// For Login Form
const loginEmail = document.getElementById('login-email');
const loginPassword = document.getElementById('login-password');
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let loginEmailTouched = false;
let loginPasswordTouched = false;

loginEmail.addEventListener('blur', function () {
    loginEmailTouched = true;
});

loginPassword.addEventListener('blur', function () {
    loginPasswordTouched = true;
});

loginEmail.addEventListener('input', function () {
    if (!loginEmailTouched) return;
    const error = document.getElementById('log-email-error');
    if (!this.value) {
        error.innerHTML = "Email cannot be empty";
    } else if (!emailRegex.test(this.value)) {
        error.innerHTML = "Please enter a valid email";
    } else {
        error.innerHTML = "";
    }
});

loginPassword.addEventListener('input', function () {
    if (!loginPasswordTouched) return;
    const error = document.getElementById('log-pass-error');
    if (!this.value) {
        error.innerHTML = "Password cannot be empty";
    } else if (this.value.length <= 7) {
        error.innerHTML = "Password must be at least 8 characters";
    } else {
        error.innerHTML = "";
    }
});

document.getElementById('login').addEventListener('click', function (event) {
    event.preventDefault();
    loginEmailTouched = true;
    loginPasswordTouched = true;
    
    const email = loginEmail.value;
    const password = loginPassword.value;
    const emailError = document.getElementById('log-email-error');
    const passError = document.getElementById('log-pass-error');
    
    let isValid = true;
    
    if (!email) {
        emailError.innerHTML = "Email cannot be empty";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.innerHTML = "Please enter a valid email";
        isValid = false;
    } else {
        emailError.innerHTML = "";
    }
    
    if (!password) {
        passError.innerHTML = "Password cannot be empty";
        isValid = false;
    } else if (password.length <= 7) {
        passError.innerHTML = "Password must be at least 8 characters";
        isValid = false;
    } else {
        passError.innerHTML = "";
    }
    
    if (isValid) {
        localStorage.setItem('userEmail', email);
        alert(`Successfully Logged In!\nEmail:${email}`);
        window.location.href = "../index.html";
    }
});

// For SignUp Form
const signupName = document.getElementById('signup-name');
const signupEmail = document.getElementById('signup-email');
const signupPassword = document.getElementById('signup-password');
const signupConfirm = document.getElementById('signup-confirm');

let signupNameTouched = false;
let signupEmailTouched = false;
let signupPasswordTouched = false;
let signupConfirmTouched = false;

signupName.addEventListener('blur', function () {
    signupNameTouched = true;
});

signupEmail.addEventListener('blur', function () {
    signupEmailTouched = true;
});

signupPassword.addEventListener('blur', function () {
    signupPasswordTouched = true;
});

signupConfirm.addEventListener('blur', function () {
    signupConfirmTouched = true;
});

signupName.addEventListener('input', function () {
    if (!signupNameTouched) return;
    document.getElementById('sign-name-error').innerHTML = this.value ? "" : "Please enter your name";
});

signupEmail.addEventListener('input', function () {
    if (!signupEmailTouched) return;
    const error = document.getElementById('sign-email-error');
    if (!this.value) {
        error.innerHTML = "Email cannot be empty";
    } else if (!emailRegex.test(this.value)) {
        error.innerHTML = "Please enter a valid email";
    } else {
        error.innerHTML = "";
    }
});

signupPassword.addEventListener('input', function () {
    if (!signupPasswordTouched) return;
    const error = document.getElementById('sign-pass-error');
    if (!this.value) {
        error.innerHTML = "Password cannot be empty";
    } else if (this.value.length <= 7) {
        error.innerHTML = "Password must be at least 8 characters";
    } else {
        error.innerHTML = "";
    }
    if (signupConfirmTouched && signupConfirm.value) {
        document.getElementById('sign-confirm-error').innerHTML = this.value !== signupConfirm.value ? "Passwords do not match" : "";
    }
});

signupConfirm.addEventListener('input', function () {
    if (!signupConfirmTouched) return;
    document.getElementById('sign-confirm-error').innerHTML = this.value !== signupPassword.value ? "Passwords do not match" : "";
});

document.getElementById('signup').addEventListener('click', function (event) {
    event.preventDefault();
    signupNameTouched = true;
    signupEmailTouched = true;
    signupPasswordTouched = true;
    signupConfirmTouched = true;

    const name = signupName.value;
    const email = signupEmail.value;
    const password = signupPassword.value;
    const confirmPassword = signupConfirm.value;
    
    const nameError = document.getElementById('sign-name-error');
    const emailError = document.getElementById('sign-email-error');
    const passError = document.getElementById('sign-pass-error');
    const confirmError = document.getElementById('sign-confirm-error');
    
    let isValid = true;
    
    if (!name) {
        nameError.innerHTML = "Please enter your name";
        isValid = false;
    } else {
        nameError.innerHTML = "";
    }
    
    if (!email) {
        emailError.innerHTML = "Email cannot be empty";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        emailError.innerHTML = "Please enter a valid email";
        isValid = false;
    } else {
        emailError.innerHTML = "";
    }
    
    if (!password) {
        passError.innerHTML = "Password cannot be empty";
        isValid = false;
    } else if (password.length <= 7) {
        passError.innerHTML = "Password must be at least 8 characters";
        isValid = false;
    } else {
        passError.innerHTML = "";
    }
    
    if (password !== confirmPassword) {
        confirmError.innerHTML = "Passwords do not match";
        isValid = false;
    } else {
        confirmError.innerHTML = "";
    }
    
    if (isValid) {
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        alert(`Account successfully created!\nName:${name}\nEmail:${email}`);
        document.getElementById("signup-form").classList.add('hidden');
        document.getElementById("login-form").classList.remove('hidden');
        document.getElementById("login-form").classList.add('trans-X');
        document.getElementById("signup-form").classList.remove('trans-X');
    }
});