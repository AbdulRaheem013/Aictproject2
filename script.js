// ===== 1. PRODUCTS =====
// To add a product, copy one line and change the values.
// oldPrice = price before sale (0 = not on sale). best = true shows in Best Sellers.
var products = [
  { id: 1, image: "images/product-1.jpg",  name: "Oxford Shirt",       category: "Shirts",   price: 3500,  oldPrice: 0,     best: true,  color: "#5c7a6b" },
  { id: 2, image: "images/product-2.jpg",  name: "Linen Shirt",        category: "Shirts",   price: 3200,  oldPrice: 4000,  best: false, color: "#8a9a8f" },
  { id: 3, image: "images/product-3.jpg",  name: "Heavyweight Denim",  category: "Jeans",    price: 6500,  oldPrice: 0,     best: true,  color: "#3b4a63" },
  { id: 4, image: "images/product-4.jpg",  name: "Slim Fit Jeans",     category: "Jeans",    price: 5500,  oldPrice: 7000,  best: false, color: "#55657f" },
  { id: 5, image: "images/product-5.jpg",  name: "Tailored Overcoat",  category: "Jackets",  price: 14500, oldPrice: 0,     best: true,  color: "#4a4540" },
  { id: 6, image: "images/product-6.jpg",  name: "Bomber Jacket",      category: "Jackets",  price: 9800,  oldPrice: 12000, best: false, color: "#6b5d4a" },
  { id: 7, image: "images/product-7.jpg",  name: "Brushed Cotton Tee", category: "T-shirts", price: 1800,  oldPrice: 0,     best: true,  color: "#a39683" },
  { id: 8, image: "images/product-8.jpg",  name: "Pocket Tee",         category: "T-shirts", price: 1500,  oldPrice: 2000,  best: false, color: "#7d7466" },
  { id: 9, image: "images/product-9.jpg",  name: "Flannel Shirt",      category: "Shirts",   price: 4200,  oldPrice: 0,     best: false, color: "#7a4a45" },
  { id: 10, image: "images/product-10.jpg", name: "Straight Jeans",     category: "Jeans",    price: 5900,  oldPrice: 0,     best: false, color: "#2f3a4f" },
  { id: 11, image: "images/product-11.jpg", name: "Wool Blazer",        category: "Jackets",  price: 16000, oldPrice: 0,     best: false, color: "#3d3a36" },
  { id: 12, image: "images/product-12.jpg", name: "Graphic Tee",        category: "T-shirts", price: 2000,  oldPrice: 0,     best: false, color: "#586b5a" }
];

// ===== 2. CART AND WISHLIST =====
// cart is a list like [{ id: 1, image: "images/product-1.jpg", qty: 2 }]. wishlist is a list of ids like [1, 5].
// We load them from the browser's memory (localStorage) so they survive a refresh.
var cart = [];
var wishlist = [];

if (localStorage.getItem("cart")) {
  cart = JSON.parse(localStorage.getItem("cart"));
}
if (localStorage.getItem("wishlist")) {
  wishlist = JSON.parse(localStorage.getItem("wishlist"));
}

function save() {
  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
}

// ===== 3. HELPERS =====
function $(id) {
  return document.getElementById(id);
}

function money(number) {
  return "PKR " + number.toLocaleString();
}

// find one product by its id
function getProduct(id) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
}

// ===== 4. SHOW PRODUCTS =====
// Takes a list of products and a box, and fills the box with product cards.
function showProducts(list, box, prefix) {
  var html = "";

  if (list.length === 0) {
    html = '<p class="empty">No products found.</p>';
  }

  for (var i = 0; i < list.length; i++) {
    var p = list[i];

    var heart = "♡";
    if (wishlist.indexOf(p.id) !== -1) {
      heart = "♥";
    }

    var saleTag = "";
    var oldPrice = "";
    if (p.oldPrice > 0) {
      saleTag = '<span class="tag">Sale</span>';
      oldPrice = '<span class="old">' + money(p.oldPrice) + "</span>";
    }

    html += '<div class="card">';
    html += '  <div class="pic" style="background:' + p.color + '">';
    html += '<span class="letter">' + p.name[0] + "</span>";
    html += '<img src="' + p.image + '" alt="' + p.name + '" onerror="this.style.display=\'none\'">';
    html += saleTag;
    html += '    <button class="heart" onclick="toggleWish(' + p.id + ')">' + heart + "</button>";
    html += "  </div>";
    html += '  <div class="info">';
    html += "    <h3>" + p.name + "</h3>";
    html += '    <p class="cat">' + p.category + "</p>";
    html += '    <p class="price">' + money(p.price) + oldPrice + "</p>";
    html += '    <select class="size" id="' + prefix + 'size-' + p.id + '">';
    html += '      <option value="S">Size S</option>';
    html += '      <option value="M" selected>Size M</option>';
    html += '      <option value="L">Size L</option>';
    html += '      <option value="XL">Size XL</option>';
    html += "    </select>";
    html += '    <button class="btn" onclick="addToCart(' + p.id + ', \'' + prefix + '\')">Add to bag</button>';
    html += "  </div>";
    html += "</div>";
  }

  box.innerHTML = html;
}

// ===== 5. SEARCH, FILTER, SORT =====
function updateShop() {
  var text = $("search").value.toLowerCase();
  var category = $("category").value;
  var sort = $("sort").value;
  var result = [];

  // check every product, keep the ones that match
  for (var i = 0; i < products.length; i++) {
    var p = products[i];

    var textOk = p.name.toLowerCase().indexOf(text) !== -1;

    var categoryOk = false;
    if (category === "all") {
      categoryOk = true;
    } else if (category === "sale") {
      categoryOk = p.oldPrice > 0;
    } else {
      categoryOk = p.category === category;
    }

    if (textOk && categoryOk) {
      result.push(p);
    }
  }

  // sort by price if the user chose it
  if (sort === "low") {
    result.sort(function (a, b) { return a.price - b.price; });
  }
  if (sort === "high") {
    result.sort(function (a, b) { return b.price - a.price; });
  }

  showProducts(result, $("products"), "shop-");
}

function showBestSellers() {
  var result = [];
  for (var i = 0; i < products.length; i++) {
    if (products[i].best === true) {
      result.push(products[i]);
    }
  }
  showProducts(result, $("best-grid"), "best-");
}

// redraw everything on the page
function refreshAll() {
  updateShop();
  showBestSellers();
  showCart();
  showWishlist();
}

// run updateShop when the user types or picks something
$("search").addEventListener("input", updateShop);
$("category").addEventListener("change", updateShop);
$("sort").addEventListener("change", updateShop);

// menu links like "Sale" change the category dropdown
var menuLinks = document.querySelectorAll("[data-filter]");
for (var i = 0; i < menuLinks.length; i++) {
  menuLinks[i].addEventListener("click", function () {
    $("category").value = this.getAttribute("data-filter");
    updateShop();
  });
}

// ===== 6. CART =====
// prefix tells us which product grid the button was clicked in (to read its size)
function addToCart(id, prefix) {
  var size = "M";                      // default size (used by the wishlist)
  if (prefix) {
    size = $(prefix + "size-" + id).value;
  }

  var found = false;
  for (var i = 0; i < cart.length; i++) {
    // same product AND same size = same line in the bag
    if (cart[i].id === id && cart[i].size === size) {
      cart[i].qty = cart[i].qty + 1;
      found = true;
    }
  }

  if (found === false) {
    cart.push({ id: id, size: size, qty: 1 });
  }

  save();
  showCart();
  openDrawer("cart");
}

// index = position of the item in the cart list (0, 1, 2 ...)
function changeQty(index, amount) {
  cart[index].qty = cart[index].qty + amount;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);             // remove this item
  }
  save();
  showCart();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  save();
  showCart();
}

function showCart() {
  var html = "";
  var total = 0;
  var count = 0;

  if (cart.length === 0) {
    html = '<p class="empty">Your bag is empty.</p>';
  }

  for (var i = 0; i < cart.length; i++) {
    var p = getProduct(cart[i].id);
    var qty = cart[i].qty;
    var size = cart[i].size;
    total = total + p.price * qty;
    count = count + qty;

    html += '<div class="row">';
    html += "  <div>";
    html += "    <strong>" + p.name + "</strong>";
    html += "    <small>" + money(p.price) + " | Size " + size + "</small>";
    html += '    <div class="qty">';
    html += '      <button onclick="changeQty(' + i + ', -1)">-</button>';
    html += "      <span>" + qty + "</span>";
    html += '      <button onclick="changeQty(' + i + ', 1)">+</button>';
    html += "    </div>";
    html += "  </div>";
    html += '  <button class="remove" onclick="removeFromCart(' + i + ')">Remove</button>';
    html += "</div>";
  }

  $("cart-items").innerHTML = html;
  $("cart-total").textContent = money(total);
  $("cart-count").textContent = count;
}

// ===== 7. WISHLIST =====
function toggleWish(id) {
  var position = wishlist.indexOf(id);

  if (position === -1) {
    wishlist.push(id);               // not saved yet, so add it
  } else {
    wishlist.splice(position, 1);    // already saved, so remove it
  }

  save();
  refreshAll();
}

function showWishlist() {
  var html = "";

  if (wishlist.length === 0) {
    html = '<p class="empty">No saved items yet.</p>';
  }

  for (var i = 0; i < wishlist.length; i++) {
    var p = getProduct(wishlist[i]);

    html += '<div class="row">';
    html += "  <div><strong>" + p.name + "</strong><small>" + money(p.price) + "</small></div>";
    html += "  <div>";
    html += '    <button class="remove" onclick="addToCart(' + p.id + ')">Add to bag</button>';
    html += '    <button class="remove" onclick="toggleWish(' + p.id + ')">Remove</button>';
    html += "  </div>";
    html += "</div>";
  }

  $("wish-items").innerHTML = html;
  $("wish-count").textContent = wishlist.length;
}

// ===== 8. OPEN AND CLOSE PANELS =====
// A panel opens when we add the CSS class "open". It closes when we remove it.
function openDrawer(name) {
  closeAll();
  $(name).classList.add("open");
  $("overlay").classList.add("show");
}

function closeAll() {
  $("cart").classList.remove("open");
  $("wishlist").classList.remove("open");
  $("overlay").classList.remove("show");
}

$("cart-btn").addEventListener("click", function () { openDrawer("cart"); });
$("wishlist-btn").addEventListener("click", function () { openDrawer("wishlist"); });
$("overlay").addEventListener("click", closeAll);

var closeButtons = document.querySelectorAll(".close");
for (var j = 0; j < closeButtons.length; j++) {
  closeButtons[j].addEventListener("click", closeAll);
}

// ===== 9. CHECKOUT =====
$("checkout-btn").addEventListener("click", function () {
  if (cart.length === 0) {
    alert("Your bag is empty.");
    return;
  }
  closeAll();
  $("checkout").classList.add("show");
});

$("checkout-cancel").addEventListener("click", function () {
  $("checkout").classList.remove("show");
});

$("checkout-form").addEventListener("submit", function (event) {
  event.preventDefault();            // stops the page from reloading
  var name = $("c-name").value;

  cart = [];                         // empty the bag
  save();
  showCart();

  $("checkout").classList.remove("show");
  $("checkout-form").reset();
  alert("Thank you, " + name + "! Your order is placed. Pay cash on delivery.");
});

// ===== 10. NEWSLETTER =====
$("news-form").addEventListener("submit", function (event) {
  event.preventDefault();
  $("news-msg").textContent = "Thanks for subscribing!";
  $("news-form").reset();
});

// ===== 11. START =====
refreshAll();

// ===== 12. AUTOMATIC SLIDER =====
var slides = document.querySelectorAll(".slide");
var current = 0;
var timer;

// make one dot for every slide
var dotsHtml = "";
for (var d = 0; d < slides.length; d++) {
  dotsHtml += '<button onclick="goToSlide(' + d + ')" aria-label="Slide ' + (d + 1) + '"></button>';
}
$("dots").innerHTML = dotsHtml;

// show slide number n (and wrap around at the ends)
function goToSlide(n) {
  if (n >= slides.length) { n = 0; }
  if (n < 0) { n = slides.length - 1; }
  current = n;

  var dots = $("dots").children;
  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove("active");
    dots[i].classList.remove("on");
  }
  slides[current].classList.add("active");
  dots[current].classList.add("on");
}

function startSlider() {
  timer = setInterval(function () { goToSlide(current + 1); }, 5000);
}
function stopSlider() {
  clearInterval(timer);
}

$("next").addEventListener("click", function () { goToSlide(current + 1); });
$("prev").addEventListener("click", function () { goToSlide(current - 1); });

// pause while the mouse is on the slider
$("home").addEventListener("mouseenter", stopSlider);
$("home").addEventListener("mouseleave", startSlider);

goToSlide(0);
startSlider();