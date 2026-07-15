function verifyOTP(){


let otp =
document.getElementById("otp").value;



if(otp.length == 4){


document.getElementById("msg").innerHTML =
"✅ OTP Verified Successfully";



document.body.classList.add("page-out");



setTimeout(()=>{


window.location.href="dashboard.html";


},800);



}

else{


document.getElementById("msg").innerHTML =
"❌ Enter 4 Digit OTP";


}


}