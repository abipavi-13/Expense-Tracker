function login(){

let username = document.getElementById("username").value;

let password = document.getElementById("password").value;


if(username==="admin" && password==="1234"){


let otp = Math.floor(1000 + Math.random()*9000);


localStorage.setItem("otp",otp);



document.body.classList.add("page-out");



setTimeout(()=>{

window.location.href="otp.html";

},700);



}

else{


document.getElementById("error").innerHTML=
"❌ Invalid Username or Password";


}

}