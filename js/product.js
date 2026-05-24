const wishBtn = document.querySelector(".wish-btn");
const heart = wishBtn.querySelector(".heart");

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const name = wishBtn.dataset.name;
const price = Number(wishBtn.dataset.price);

let inWishlist = false;
for (let i = 0; i < wishlist.length; i++) {
  if (wishlist[i].name === name) {
    inWishlist = true;
  }
}

if (inWishlist === true) {
  wishBtn.classList.add("active");
  heart.textContent = "♥";
}

wishBtn.addEventListener("click", function () {
  let found = -1;
  for (let i = 0; i < wishlist.length; i++) {
    if (wishlist[i].name === name) {
      found = i;
    }
  }

  if (found === -1) {
    wishlist.push({ name: name, price: price });
    wishBtn.classList.add("active");
    heart.textContent = "♥";
  } else {
    wishlist.splice(found, 1);
    wishBtn.classList.remove("active");
    heart.textContent = "♡";
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
});
