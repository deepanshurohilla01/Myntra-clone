const products = [
  {
    id: 1,
    brand: "Roadster",
    name: "Men Slim Fit Checked Shirt",
    price: 899,
    oldPrice: 1799,
    off: 50,
    color: "linear-gradient(130deg, #f94f6d, #f9a64f)",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    brand: "Anouk",
    name: "Women Printed Kurta Set",
    price: 1199,
    oldPrice: 2399,
    off: 50,
    color: "linear-gradient(130deg, #6a11cb, #2575fc)",
    image:
      "https://images.unsplash.com/photo-1610030469668-5d4f7f4f9f7d?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    brand: "H&M",
    name: "Cotton Graphic T-shirt",
    price: 699,
    oldPrice: 999,
    off: 30,
    color: "linear-gradient(130deg, #11998e, #38ef7d)",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    brand: "Puma",
    name: "Unisex Running Shoes",
    price: 2499,
    oldPrice: 4999,
    off: 50,
    color: "linear-gradient(130deg, #f857a6, #ff5858)",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    brand: "Mast & Harbour",
    name: "Striped Casual Top",
    price: 799,
    oldPrice: 1599,
    off: 50,
    color: "linear-gradient(130deg, #f7971e, #ffd200)",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    brand: "W",
    name: "Ethnic A-Line Dress",
    price: 1499,
    oldPrice: 2999,
    off: 50,
    color: "linear-gradient(130deg, #4568dc, #b06ab3)",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 7,
    brand: "HRX",
    name: "Training Track Pants",
    price: 999,
    oldPrice: 1999,
    off: 50,
    color: "linear-gradient(130deg, #43cea2, #185a9d)",
    image:
      "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 8,
    brand: "DressBerry",
    name: "Women Shoulder Bag",
    price: 1299,
    oldPrice: 2599,
    off: 50,
    color: "linear-gradient(130deg, #ee0979, #ff6a00)",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
  },
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const resultText = document.getElementById("resultText");
const cartCount = document.getElementById("cartCount");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const slides = document.querySelectorAll(".slide");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");

let currentSlide = 0;
let cartItems = 0;
let slideTimer = null;

function formatCurrency(value) {
  return `Rs ${value.toLocaleString("en-IN")}`;
}

function renderProducts(list) {
  if (!list.length) {
    productGrid.innerHTML = "<p>No products found.</p>";
    return;
  }

  productGrid.innerHTML = list
    .map(
      (item) => `
      <article class="product-card">
        <div class="product-thumb" style="background:${item.color};">
          <img src="${item.image}" alt="${item.brand} ${item.name}" loading="lazy" />
        </div>
        <div class="product-info">
          <p class="brand">${item.brand}</p>
          <p class="name">${item.name}</p>
          <div class="price-wrap">
            <span class="price">${formatCurrency(item.price)}</span>
            <span class="old-price">${formatCurrency(item.oldPrice)}</span>
            <span class="off">(${item.off}% OFF)</span>
          </div>
          <button class="add-btn" data-id="${item.id}">ADD TO BAG</button>
        </div>
      </article>
    `
    )
    .join("");
}

function updateSlides(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  updateSlides(currentSlide);
}

function startSlider() {
  slideTimer = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, 4200);
}

function resetSlider() {
  clearInterval(slideTimer);
  startSlider();
}

searchInput.addEventListener("input", (event) => {
  const keyword = event.target.value.toLowerCase().trim();
  const filtered = products.filter(
    (item) =>
      item.brand.toLowerCase().includes(keyword) ||
      item.name.toLowerCase().includes(keyword)
  );
  renderProducts(filtered);
  resultText.textContent = keyword
    ? `${filtered.length} result(s) for "${keyword}"`
    : "Showing all products";
});

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".add-btn");
  if (!button) {
    return;
  }
  cartItems += 1;
  cartCount.textContent = String(cartItems);
  button.textContent = "ADDED";
  button.disabled = true;
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

prevSlide.addEventListener("click", () => {
  goToSlide(currentSlide - 1);
  resetSlider();
});

nextSlide.addEventListener("click", () => {
  goToSlide(currentSlide + 1);
  resetSlider();
});

renderProducts(products);
updateSlides(currentSlide);
startSlider();
