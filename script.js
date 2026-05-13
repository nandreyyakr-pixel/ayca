// LOGIN TOGGLE
function toggleLogin() {
  const box = document.getElementById('loginBox');
  box.style.display = box.style.display === 'block' ? 'none' : 'block';
}

// SWIPER
var swiper = new Swiper('.mySwiper', {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
  autoplay: { delay: 2000 },
});

var swiper2 = new Swiper('.productSwiper', {
  slidesPerView: 3,
  spaceBetween: 20,
  loop: true,
});

let cart = [];

// BUKA CART
function toggleCart() {
  document.getElementById('cartBox').classList.toggle('active');
}

// TAMBAH PRODUK
function addToCart(name, price) {
  cart.push({ name, price });
  displayCart();
}

// TAMPILKAN CART
function displayCart() {
  const cartItems = document.getElementById('cartItems');
  const total = document.getElementById('total');

  cartItems.innerHTML = '';
  let sum = 0;

  cart.forEach((item) => {
    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.name}</span>
        <span>${item.price}</span>
      </div>
    `;
    sum += item.price;
  });

  total.innerText = sum;
}

// CHECKOUT
function openCheckout() {
  document.getElementById('checkoutBox').style.display = 'block';
}

// ORDER
function orderNow() {
  alert('Pesanan berhasil! 🎉');
  cart = [];
  displayCart();
  document.getElementById('checkoutBox').style.display = 'none';
}

// buka search
function toggleSearch() {
  const box = document.getElementById('searchBox');

  if (box.style.display === 'block') {
    box.style.display = 'none';
  } else {
    box.style.display = 'block';
  }
}

// search produk
function searchProduct() {
  let input = document.getElementById('searchInput').value.toLowerCase();

  let products = document.querySelectorAll('.product-item');

  products.forEach((product) => {
    let name = product.dataset.name;

    if (name.includes(input)) {
      product.style.display = 'block';
    } else {
      product.style.display = 'none';
    }
  });
}
