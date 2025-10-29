// ===== Mobile Navigation Toggle =====
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar").querySelector("ul");

menuToggle.addEventListener("click", () => {
  navbar.classList.toggle("active");

  // Toggle icon between ☰ and ✖
  if (navbar.classList.contains("active")) {
    menuToggle.textContent = "✖";
  } else {
    menuToggle.textContent = "☰";
  }
});

// ===== Digital Product Data =====
const products = [
  {
    title: "AI Branding Ebook",
    category: "ai",
    image: "assets/product4.jpeg",
    price: 15,
    description: "A guide to creating AI-driven branding for your business.",
    link: "https://gumroad.com/ai-branding",
  },
  {
    title: "Social Media Growth Guide",
    category: "marketing",
    image: "assets/product2.jpeg",
    price: 10,
    description: "Boost your social media reach using AI strategies.",
    link: "https://gumroad.com/social-media-growth",
  },
  {
    title: "Creative Design Templates",
    category: "design",
    image: "assets/product3.jpeg",
    price: 8,
    description: "Beautiful templates for Canva & Figma to design faster.",
    link: "https://gumroad.com/design-templates",
  },
  {
    title: "Automation for Beginners",
    category: "ai",
    image: "assets/product1.jpeg",
    price: 20,
    description: "Learn to automate your daily tasks using AI tools.",
    link: "https://gumroad.com/automation",
  },
];

// ===== DOM Elements =====
const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const filterCategory = document.getElementById("filterCategory");

// ===== Add Sort Dropdown (Price Filter) =====
const filterBar = document.querySelector(".search-filter");
const sortSelect = document.createElement("select");
sortSelect.id = "sortPrice";
sortSelect.innerHTML = `
  <option value="default">Sort by Price</option>
  <option value="low-high">Low to High</option>
  <option value="high-low">High to Low</option>
`;
filterBar.appendChild(sortSelect);

// ===== Display Products =====
function displayProducts(filteredProducts) {
  productGrid.innerHTML = "";
  filteredProducts.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>Category: ${product.category.toUpperCase()}</p>
      <p><strong>Price:</strong> $${product.price}</p>
      <button class="btn view-btn">View</button>
    `;

    // View details popup
    card.querySelector(".view-btn").addEventListener("click", () => {
      openProductModal(product);
    });

    productGrid.appendChild(card);
  });
}

// ===== Initial Display =====
displayProducts(products);

// ===== Filter + Sort Logic =====
searchInput.addEventListener("input", filterProducts);
filterCategory.addEventListener("change", filterProducts);
sortSelect.addEventListener("change", filterProducts);

function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  const selectedCategory = filterCategory.value;
  const sortOrder = sortSelect.value;

  let filtered = products.filter((product) => {
    const matchesText = product.title.toLowerCase().includes(searchText);
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesText && matchesCategory;
  });

  // Sort by price
  if (sortOrder === "low-high") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-low") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayProducts(filtered);
}

// ===== Product Modal =====
const modal = document.createElement("div");
modal.classList.add("product-modal");
modal.innerHTML = `
  <div class="modal-content">
    <span class="close-btn">&times;</span>
    <img src="" alt="Product Image" class="modal-img">
    <h3 class="modal-title"></h3>
    <p class="modal-desc"></p>
    <p class="modal-price"></p>
    <button class="btn buy-btn">Buy on Gumroad</button>
  </div>
`;
document.body.appendChild(modal);

const modalImg = modal.querySelector(".modal-img");
const modalTitle = modal.querySelector(".modal-title");
const modalDesc = modal.querySelector(".modal-desc");
const modalPrice = modal.querySelector(".modal-price");
const buyBtn = modal.querySelector(".buy-btn");
const closeBtn = modal.querySelector(".close-btn");

function openProductModal(product) {
  modalImg.src = product.image;
  modalTitle.textContent = product.title;
  modalDesc.textContent = product.description;
  modalPrice.textContent = `Price: $${product.price}`;
  buyBtn.onclick = () => window.open(product.link, "_blank");
  modal.style.display = "flex";
}

closeBtn.onclick = () => (modal.style.display = "none");
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};

// ===== Optional: Close menu on link click (for better UX on mobile) =====
document.querySelectorAll("nav ul li a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navbar.classList.contains("active")) {
      navbar.classList.remove("active");
      menuToggle.textContent = "☰";
    }
  });
});
// ===== Welcome Overlay Logic =====
window.addEventListener("load", () => {
  const overlay = document.getElementById("welcome-overlay");

  // Always show overlay on page reload
  overlay.classList.remove("hide");

  // Hide overlay after 3 seconds
  setTimeout(() => {
    overlay.classList.add("hide");
  }, 2000);
});
// ===== Hero Text Scroll Animation =====
const heroText = document.querySelector(".hero-text");

// Intersection Observer to trigger on scroll or home nav click
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        heroText.classList.add("animate");
      } else {
        heroText.classList.remove("animate"); // optional: re-animate when revisit
      }
    });
  },
  { threshold: 0.4 } // triggers when 40% visible
);

observer.observe(heroText);

// Optional: Re-trigger animation on "Home" nav click
const homeLink = document.querySelector('a[href="#hero"]');
if (homeLink) {
  homeLink.addEventListener("click", () => {
    heroText.classList.remove("animate");
    setTimeout(() => heroText.classList.add("animate"), 100);
  });
}
