function loadCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const tbody = document.getElementById("cart-body");
    const totalEl = document.getElementById("total-amount");

    tbody.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        const amount = item.price * item.quantity;
        total += amount;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>${item.quantity}</td>
            <td>₹${amount.toFixed(2)}</td>
            <td><button onclick="removeItem(${index})">Remove</button></td>
        `;
        tbody.appendChild(row);
    });

    totalEl.innerHTML = `<strong>₹${total.toFixed(2)}</strong>`;
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

function clearCart() {
    if (confirm("Are you sure you want to clear the cart?")) {
        localStorage.removeItem("cart");
        loadCart();
    }
}

function proceedToPayment() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Your cart is empty. Add items to proceed.");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const confirmPayment = confirm(`Total amount is ₹${total.toFixed(2)}. Do you want to proceed to payment?`);

    if (confirmPayment) {
        alert("Payment Successful! Thank you for your purchase.");
        localStorage.removeItem("cart");
        loadCart();
    }
}

window.onload = loadCart;
