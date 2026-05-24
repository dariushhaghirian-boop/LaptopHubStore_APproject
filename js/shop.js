import products from "./products.js";

const productList = document.getElementById("product-list");

const cartItems = document.getElementById("cart-items");
const cartTable = document.getElementById("cart-table");
const cartTotal = document.getElementById("cart-total");
const emptyMessage = document.getElementById("empty-cart-msg");

const wishItems = document.getElementById("wish-items");
const wishTable = document.getElementById("wish-table");
const emptyWishMessage = document.getElementById("empty-wish-msg");

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function renderProducts() {
  for (let i = 0; i < products.length; i++) {
    const p = products[i];

    const article = document.createElement("article");
    article.className = "product";

    const wrapper = document.createElement("div");
    wrapper.className = "image-wrapper";

    const img = document.createElement("img");
    img.src = p.image;
    img.alt = p.name;

    const cartBtn = document.createElement("button");
    cartBtn.className = "cart-btn";
    cartBtn.dataset.id = p.id;
    const cartIcon = document.createElement("img");
    cartIcon.src = "./assets/cart.png";
    cartIcon.alt = "cart";
    cartBtn.appendChild(cartIcon);

    const wishBtn = document.createElement("button");
    wishBtn.className = "wish-btn";
    wishBtn.dataset.id = p.id;
    wishBtn.textContent = "♡";

    for (let j = 0; j < wishlist.length; j++) {
      if (wishlist[j].id === p.id) {
        wishBtn.textContent = "♥";
        wishBtn.classList.add("active");
      }
    }

    wrapper.appendChild(img);
    wrapper.appendChild(cartBtn);
    wrapper.appendChild(wishBtn);

    const title = document.createElement("h3");
    title.textContent = p.name;

    const desc = document.createElement("p");
    desc.textContent = p.description;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = p.price + " EUR";

    const link = document.createElement("a");
    link.href = p.page;
    link.className = "button";
    link.textContent = "Bekijk product";

    article.appendChild(wrapper);
    article.appendChild(title);
    article.appendChild(desc);
    article.appendChild(price);
    article.appendChild(link);

    productList.appendChild(article);
  }
}

function addCartListeners() {
  const cartButtons = document.querySelectorAll(".cart-btn");
  cartButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const id = Number(button.dataset.id);

      let product = null;
      for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
          product = products[i];
        }
      }

      let found = false;
      for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === product.id) {
          cart[i].qty = cart[i].qty + 1;
          found = true;
        }
      }
      if (found === false) {
        cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          qty: 1,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });
  });
}

function addWishListeners() {
  const wishButtons = document.querySelectorAll(".wish-btn");
  wishButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const id = Number(button.dataset.id);

      let product = null;
      for (let i = 0; i < products.length; i++) {
        if (products[i].id === id) {
          product = products[i];
        }
      }

      let foundIndex = -1;
      for (let i = 0; i < wishlist.length; i++) {
        if (wishlist[i].id === product.id) {
          foundIndex = i;
        }
      }

      if (foundIndex === -1) {
        wishlist.push({
          id: product.id,
          name: product.name,
          price: product.price,
        });
        button.textContent = "♥";
        button.classList.add("active");
      } else {
        wishlist.splice(foundIndex, 1);
        button.textContent = "♡";
        button.classList.remove("active");
      }

      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      renderWishlist();
    });
  });
}

function renderCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    emptyMessage.style.display = "block";
    cartTable.style.display = "none";
    cartTotal.textContent = "";
    return;
  }

  emptyMessage.style.display = "none";
  cartTable.style.display = "table";

  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    total = total + item.price * item.qty;

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    if (item.qty > 1) {
      nameCell.textContent = item.name + " (" + item.qty + ")";
    } else {
      nameCell.textContent = item.name;
    }

    const priceCell = document.createElement("td");
    priceCell.textContent = item.price * item.qty + " EUR";

    const removeCell = document.createElement("td");
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.className = "remove-btn";
    removeBtn.addEventListener("click", function () {
      cart.splice(i, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });
    removeCell.appendChild(removeBtn);

    row.appendChild(nameCell);
    row.appendChild(priceCell);
    row.appendChild(removeCell);
    cartItems.appendChild(row);
  }

  cartTotal.textContent = "Totaal: " + total + " EUR";
}

function updateWishButtons() {
  const wishButtons = document.querySelectorAll(".wish-btn");
  wishButtons.forEach(function (button) {
    const id = Number(button.dataset.id);
    let found = false;
    for (let i = 0; i < wishlist.length; i++) {
      if (wishlist[i].id === id) {
        found = true;
      }
    }
    if (found === true) {
      button.textContent = "♥";
      button.classList.add("active");
    } else {
      button.textContent = "♡";
      button.classList.remove("active");
    }
  });
}

function renderWishlist() {
  wishItems.innerHTML = "";

  if (wishlist.length === 0) {
    emptyWishMessage.style.display = "block";
    wishTable.style.display = "none";
    return;
  }

  emptyWishMessage.style.display = "none";
  wishTable.style.display = "table";

  for (let i = 0; i < wishlist.length; i++) {
    const item = wishlist[i];

    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = item.name;

    const priceCell = document.createElement("td");
    priceCell.textContent = item.price + " EUR";

    const removeCell = document.createElement("td");
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.className = "remove-btn";
    removeBtn.addEventListener("click", function () {
      wishlist.splice(i, 1);
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      updateWishButtons();
      renderWishlist();
    });
    removeCell.appendChild(removeBtn);

    row.appendChild(nameCell);
    row.appendChild(priceCell);
    row.appendChild(removeCell);
    wishItems.appendChild(row);
  }
}

renderProducts();
addCartListeners();
addWishListeners();
renderCart();
renderWishlist();
