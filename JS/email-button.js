



function subButton() {

    const Subscribe=document.getElementById("Email").value;

    if (Subscribe ==="") {
        document.getElementById("alert").innerHTML="Email is required to subscribe !"
        document.getElementById("alert").style.color="#800000"
        document.getElementById("alert").style.textAlign="center"

    }
   
    else{
        document.getElementById("alert").innerHTML="Thank you for subscribing us !"
        document.getElementById("alert").style.color="#FFFFFF"
        document.getElementById("alert").style.textAlign="center"
    }
    
    }
