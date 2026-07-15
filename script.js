function login(){

let username=document.getElementById("username").value;

let password=document.getElementById("password").value;

if(username==="admin" && password==="1234"){

alert("Login Successful");

window.location="dashboard.html";

}
else{

document.getElementById("error").innerHTML="Invalid Username or Password";

}

}