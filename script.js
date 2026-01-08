const prices = {
    1: 2190,
    2: 2590
};

function addToCart(id) {
    const size = document.getElementById("size" + id).value;
    if (!size) {
        alert("Выберите размер");
        return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = cart.find(i => i.id === id && i.size === size);

    if (item) {
        item.qty += 1;
    } else {
        cart.push({
            id,
            size,
            price: prices[id],
            qty: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Товар добавлен в корзину");
}

function loadCart() {
    const cartDiv = document.getElementById("cart");
    if (!cartDiv) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cartDiv.innerHTML = "";

    cart.forEach((item, index) => {
        total += item.price * item.qty;

        cartDiv.innerHTML += `
            <div class="cart-item">
                <span>Товар ${item.id} (${item.size})</span>

                <div>
                    <button onclick="changeQty(${index}, -1)">−</button>
                    <strong>${item.qty}</strong>
                    <button onclick="changeQty(${index}, 1)">+</button>
                </div>

                <span>${item.price * item.qty} ₽</span>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}

function changeQty(index, change) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].qty += change;

    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
}

loadCart();
