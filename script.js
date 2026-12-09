function addItem(name, price) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to your order!");
}

function showOrder() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let orderItems = document.getElementById("order-items");
    let totalPrice = document.getElementById("total-price");

    if (!orderItems || !totalPrice) {
        return;
    }

    orderItems.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        orderItems.innerHTML += `
            <div class="order-item">
                <h3>${item.name}</h3>
                <p>Price: ${item.price} JD</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: ${itemTotal} JD</p>
                <button onclick="changeQuantity(${index}, -1)">−</button>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    totalPrice.textContent = total + " JD";
}

function changeQuantity(index, amount) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    showOrder();
}

function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));
    showOrder();
}

function confirmOrder() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Your order is empty!");
        return;
    }

    alert("Thank you! Your order has been confirmed.");

    localStorage.removeItem("cart");
    showOrder();
}

showOrder();