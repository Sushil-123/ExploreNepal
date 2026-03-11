




function sendButton(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (username === "") {
        document.getElementById("user-error").innerHTML = "Please enter your name"
    }

    else if (email === "") {
        document.getElementById("email-error").innerHTML = "Email cannot be empty"
    }

    else if (message === "") {
        document.getElementById("msg-error").innerHTML = "Message cannot be empty"
    }

    else {
        document.getElementById("success-msg").innerHTML = "Message sent successfully !"
    }

};