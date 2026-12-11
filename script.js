const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const button = document.getElementById("login-button");


button.addEventListener("click" ,()=>{
    if(passwordInput.value === "1234" && usernameInput.value === "admin"){
alert("password is correct");
    }
    else{
alert("password is incorrect");
    }
})

function togglePasswordVisibility() {
    const passwordInput = document.getElementById("password");
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
    }
    else{
        passwordInput.Type = "password";
    }
}