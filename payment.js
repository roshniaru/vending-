document.addEventListener("DOMContentLoaded", () => {
  const selectedProducts = JSON.parse(localStorage.getItem("selectedProducts")) || [];
  const productStock = JSON.parse(localStorage.getItem("productStock")) || [];
  const productName = document.getElementById("productName");
  const totalPrice = document.getElementById("totalPrice");
  const successMsg = document.getElementById("successMsg");

  if (selectedProducts.length === 0) {
    document.querySelector(".summary").innerHTML = "<p><strong>No product selected!</strong></p>";
    return;
  }


  const names = selectedProducts.map(p => `${p.name} (x${p.qty})`).join(", ");
  let total = selectedProducts.reduce((sum, p) => sum + p.price * p.qty, 0);
  productName.innerText = names;
  totalPrice.innerText = total.toFixed(2);

  window.processPayment = function () {
    const code = document.getElementById("discount").value.trim();
    const method = document.getElementById("method").value;

    // if (code === "") {
    //   alert("Please enter a coupon code before proceeding.");
    //   return;
    // } else if (code !== "SAVE30") {
    //   alert(" Invalid coupon code! Use SAVE30.");
    //   return;
    // }

    if (!method) {
      alert(" Please select a payment method.");
      return;
    }

 
    total *= 0.7;
    totalPrice.innerText = total.toFixed(2);

  
    selectedProducts.forEach(item => {
      productStock[item.index] -= item.qty;
    });

    
    localStorage.setItem("productStock", JSON.stringify(productStock));

    successMsg.style.display = "block";
    setTimeout(() => {
      alert(" Payment successful! Enjoy your snacks!");
      window.location.href = "index.html";
    }, 1500);
  };
});
