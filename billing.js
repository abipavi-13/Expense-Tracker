let total = 0;


function addProduct(){


let name =
document.getElementById("product").value;


let price =
Number(document.getElementById("price").value);


let qty =
Number(document.getElementById("quantity").value);



let amount = price * qty;



total = total + amount;



document.getElementById("items").innerHTML +=

`
<div class="item">

<h3>${name}</h3>

<p>
Price : ₹${price}
</p>

<p>
Quantity : ${qty}
</p>

<p>
Amount : ₹${amount}
</p>

<hr>

</div>
`;



document.getElementById("total").innerHTML=total;



// clear fields

document.getElementById("product").value="";
document.getElementById("price").value="";
document.getElementById("quantity").value="";


}



function payNow(){


if(total==0){

alert("Please add product");

}

else{


localStorage.setItem(
"billAmount",
total
);


window.location="payment.html";


}



}



function backHome(){

window.location="dashboard.html";

}