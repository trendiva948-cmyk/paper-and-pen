let cart = [];
let orders = [];

const items = document.getElementById("cartItems");
const total = document.getElementById("total");

function showCart() {
  items.innerHTML = cart.map(x => x.name + " - ₹" + x.price).join("<br>") || "Cart is empty";
  total.innerHTML = "Total: ₹" + cart.reduce((s, x) => s + x.price, 0);
}

document.getElementById("loginForm").onsubmit = e => {
  e.preventDefault();
  loginMessage.innerHTML = "Welcome, " + username.value;
  document.getElementById("home").scrollIntoView();
};

document.querySelectorAll(".add-cart, .buy-now").forEach(btn => {
  btn.onclick = () => {
    cart.push({name: btn.dataset.name, price: Number(btn.dataset.price)});
    showCart();
    document.getElementById(btn.classList.contains("buy-now") ? "checkout" : "cart").scrollIntoView();
  };
});

document.getElementById("checkoutButton").onclick = () => {
  document.getElementById("checkout").scrollIntoView();
};

document.getElementById("checkoutForm").onsubmit = e => {
  e.preventDefault();
  if (!cart.length) return alert("Your cart is empty!");

  let amount = cart.reduce((s, x) => s + x.price, 0);
  orders.push("Order: ₹" + amount);
  orderList.innerHTML = orders.join("<br>");
  orderMessage.innerHTML = "Thank you, " + customerName.value + "!";
  cart = [];
  showCart();
  document.getElementById("confirmation").scrollIntoView();
};
