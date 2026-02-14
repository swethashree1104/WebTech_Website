/* ================= CART COUNT ================= */

function updateCartCount(){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = document.getElementById("count");
  if(count){
    count.innerText = cart.length;
  }
}

/* ================= ADD TO CART ================= */

function addToCart(name, price){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({name, price});

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert(name + " added to cart 💜");
}


/* ================= NAME FRAME ================= */

function addNameFrame(){

  let name = prompt("Enter the name for the Name Frame:");

  if(name && name.trim() !== ""){
    addToCart("Name Frame (" + name + ")", 799);
  }
}


/* ================= CUSTOM GIFT ================= */

function addCustomGift(){

  let fileName = prompt("Enter the image file name for your custom gift:");

  if(fileName && fileName.trim() !== ""){
    addToCart("Custom Gift (" + fileName + ")", 1499);
  }
}


/* ================= DISPLAY CART ================= */

function displayCart(){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let cartItems = document.getElementById("cartItems");
  let total = document.getElementById("total");

  if(!cartItems) return;

  cartItems.innerHTML = "";

  let totalPrice = 0;

  cart.forEach((item, index) => {

    totalPrice += item.price;

    cartItems.innerHTML += `
      <div class="cart-box">
        <h3>${item.name}</h3>
        <p>₹${item.price}</p>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  if(total){
    total.innerText = "Total: ₹" + totalPrice;
  }
}


/* ================= REMOVE ITEM ================= */

function removeFromCart(index){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.splice(index, 1);

  localStorage.setItem("cart", JSON.stringify(cart));

  displayCart();
  updateCartCount();
}


/* ================= SEARCH ================= */

function searchProducts(){

  let input = document.getElementById("searchBar").value.toLowerCase();

  let items = document.getElementsByClassName("item");

  for(let i = 0; i < items.length; i++){

    let title = items[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

    if(title.includes(input)){
      items[i].style.display = "block";
    }
    else{
      items[i].style.display = "none";
    }
  }
}


/* ================= LOGIN VALIDATION ================= */

function validateLogin(){

  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if(!email.match(emailPattern)){
    alert("Enter a valid email ❌");
    return false;
  }

  if(password.length < 6){
    alert("Password must be at least 6 characters ❌");
    return false;
  }

  alert("Login Successful 💜");
  window.location.href = "product.html";

  return false;
}


/* ================= PAGE LOAD ================= */

window.onload = function(){
  updateCartCount();
  displayCart();
};
