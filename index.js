
let products = [
  { name: "Coca-Cola", price: 40, image: "coke.png", stock: 10 },
  { name: "Pepsi", price: 35, image: "pepsi.png", stock: 10 },
  { name: "Frooti", price: 25, image: "frooti.png", stock: 10 },
  { name: "Sprite", price: 35, image: "sprite.png", stock: 10 },
  { name: "Red Bull", price: 120, image: "redbull.png", stock: 10 },
  { name: "Lays", price: 30, image: "lays.png", stock: 10 },
  { name: "Snickers", price: 45, image: "snickers.png", stock: 10 },
  { name: "Oreo", price: 40, image: "oreo.png", stock: 10 },
  { name: "KitKat", price: 35, image: "kitkat.png", stock: 10 },
  { name: "Doritos", price: 50, image: "doritos.png", stock: 10 }
];


const savedStock = JSON.parse(localStorage.getItem("productStock"));
if (savedStock) {
  products.forEach((p, i) => {
    if (savedStock[i] !== undefined) p.stock = savedStock[i];
  });
}


const productList = document.getElementById("productList");
productList.innerHTML = "";
products.forEach((p, index) => {
  productList.innerHTML += `
    <div class="product">
      <img src="${p.image}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Price: ₹${p.price}</p>
      <p>Available: <span id="stock${index}">${p.stock}</span></p>
      <label>Qty: <input type="number" id="qty${index}" min="0" max="${p.stock}" value="0"></label>
    </div>
  `;
});


function goToPayment() {
  const selected = [];

  products.forEach((p, index) => {
    const qty = parseInt(document.getElementById(`qty${index}`).value);
    if (qty > 0) {
      if (qty > p.stock) {
        alert(` Only ${p.stock} ${p.name} left!`);
        return;
      }
      selected.push({ name: p.name, price: p.price, qty, index });
    }
  });

  if (selected.length === 0) {
    alert("Please select at least one product!");
    return;
  }

  localStorage.setItem("selectedProducts", JSON.stringify(selected));
  localStorage.setItem("productStock", JSON.stringify(products.map(p => p.stock)));
  window.location.href = "payment.html";
}
