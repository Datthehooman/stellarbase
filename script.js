// Product Data
const productData = {
  id: "nike-nocta-short",
  title: "NOCTA CARDINAL STOCK WOVEN SHORT",
  vendor: "NIKE",
  sku: "468051",
  description:
    "These premium shorts feature stretch fabric for comfort and mobility. Lightweight fabric moves sweat away from your skin for quick evaporation, helping you stay dry and comfortable. Designed to feel relaxed through the seat and thighs for a casual fit.",
  metaDescription:
    "Premium stretch fabric shorts for comfort and mobility. Available in multiple sizes.",
  keywords: [
    "Nike",
    "Nocta",
    "shorts",
    "athletic wear",
    "woven shorts",
    "sportswear",
  ],
  fabrication: ["Body: 100% Nylon"],
  sizeAndFit: ["True to size"],
  colors: ["black", "white", "grey"],
  sizes: ["S", "M", "L", "XL"],
  storeName: "AREA 51",
  colorImages: {
    black: [
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA25CARDINALSTOCK7714_7ec5a1ab-daf8-4963-b65a-8b4eba3c4c2f.png?v=1757459122&width=1600",
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA24CARDINALSTOCK92.jpg?v=1757459122&width=1600",
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA24CARDINALSTOCK98.jpg?v=1757459122&width=1600",
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA24CARDINALSTOCK91.jpg?v=1757459122&width=1600",
    ],
    white: [
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA25CARDINALSTOCK7715.png?v=1757459223&width=1600",
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA25CARDINALSTOCK65_04575ba0-4bc5-48d2-9df3-3df8b7c48aa7.jpg?v=1757459223&width=1600",
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA25CARDINALSTOCK66_19dc5b1b-2a63-4e9a-8470-02add8f145e5.jpg?v=1757459223&width=1600",
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA25CARDINALSTOCK64_ac394869-27f6-4f02-ae78-c6f32ac574f2.jpg?v=1757459223&width=1600",
    ],
    grey: [
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA25CARDINALSTOCK7713_f8a83e57-b1f9-4212-b3d6-e7a21db99ab3.png?v=1757459274&width=1600",
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA24CARDINALSTOCK86_fce6dfce-8a13-43dc-9ee5-e31376863e68.jpg?v=1757459274&width=1600",
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA24CARDINALSTOCK97_ce60e240-4e48-40d5-811c-862c84d5dc9b.jpg?v=1757459274&width=1600",
      "https://www.nocta.com/cdn/shop/files/ONBODY_FA24CARDINALSTOCK85_f2cea4a5-1eaa-4822-82d7-043a45a100cd.jpg?v=1757459274&width=1600",
    ],
  },
  variants: {
    "black-S": { price: 85.0, stock: 8 },
    "black-M": { price: 85.0, stock: 12 },
    "black-L": { price: 85.0, stock: 5 },
    "black-XL": { price: 85.0, stock: 15 },
    "white-S": { price: 85.0, stock: 0 },
    "white-M": { price: 85.0, stock: 6 },
    "white-L": { price: 85.0, stock: 10 },
    "white-XL": { price: 90.0, stock: 8, originalPrice: 110.0 },
    "grey-S": { price: 85.0, stock: 3 },
    "grey-M": { price: 85.0, stock: 7 },
    "grey-L": { price: 85.0, stock: 0 },
    "grey-XL": { price: 85.0, stock: 4 },
  },
};

// State
let selectedColor = productData.colors[0];
let selectedSize = productData.sizes[1]; // Default to M
let quantity = 1;
let cart = [];

// DOM Elements
const productImagesContainer = document.querySelector(".product-images");
const productInfoContainer = document.querySelector(".product-info");
const cartBtn = document.getElementById("cartBtn");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartClose = document.getElementById("cartClose");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartItemCount = document.getElementById("cartItemCount");
const cartTotal = document.getElementById("cartTotal");
const cartFooter = document.getElementById("cartFooter");
const successMessage = document.getElementById("successMessage");

// Dynamic DOM elements (will be created)
let colorOptions, sizeOptions, quantityInput, decreaseQtyBtn, increaseQtyBtn;
let addToCartBtn,
  productPrice,
  stockInfo,
  selectedColorText,
  productTitle,
  productTitleColor;
let descriptionToggle, descriptionContent;
let image1, image2, image3, image4;

// Initialize
function init() {
  updateMetaTags();
  renderProductImages();
  renderProductInfo();
  updateProduct();
  setupEventListeners();
}

// Update Meta Tags
function updateMetaTags() {
  const variant = getCurrentVariant();
  const price = variant.price.toFixed(2);

  // Update title
  document.title = `${productData.vendor} ${
    productData.title
  } ${selectedColor.toUpperCase()} - ${price} | ${productData.storeName}`;

  // Update meta description
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute(
      "content",
      `${productData.vendor} ${
        productData.title
      } ${selectedColor.toUpperCase()} - ${productData.metaDescription}`
    );
  }

  // Update meta keywords
  const metaKeywords = document.querySelector('meta[name="keywords"]');
  if (metaKeywords) {
    const keywords = [
      ...productData.keywords,
      `${selectedColor} shorts`,
      productData.vendor,
    ].join(", ");
    metaKeywords.setAttribute("content", keywords);
  }
}

// Render Product Images
function renderProductImages() {
  const initialColor = selectedColor;
  const images = productData.colorImages[initialColor];

  productImagesContainer.innerHTML = images
    .map(
      (img, index) => `
                <div class="product-image">
                    <img src="${img}" alt="${productData.vendor} ${
        productData.title
      } ${initialColor.toUpperCase()} - Image ${index + 1}" id="image${
        index + 1
      }">
                </div>
            `
    )
    .join("");

  // Get image references
  image1 = document.getElementById("image1");
  image2 = document.getElementById("image2");
  image3 = document.getElementById("image3");
  image4 = document.getElementById("image4");
}

// Render Product Info
function renderProductInfo() {
  productInfoContainer.innerHTML = `
                <h2 class="vendor">${productData.vendor}</h2>
                <h1 class="product-title">${productData.title}</h1>
                <h1 class="product-title-color">${selectedColor.toUpperCase()}</h1>
                <p class="sku">SKU: ${productData.sku}</p>
                
                <div class="price" id="productPrice">
                    <span class="price-current">${getCurrentVariant().price.toFixed(
                      2
                    )}</span>
                </div>

                <!-- Color Selection -->
                <div class="variant-section">
                    <label class="variant-label">COLOUR</label>
                    <div class="color-options" id="colorOptions">
                        ${productData.colors
                          .map(
                            (color) => `
                            <button class="color-option color-${color} ${
                              color === selectedColor ? "selected" : ""
                            }" 
                                    data-color="${color}" 
                                    aria-label="${color}"></button>
                        `
                          )
                          .join("")}
                    </div>
                    <span id="selectedColor">${selectedColor.toUpperCase()}</span>
                </div>

                <!-- Size Selection -->
                <div class="variant-section">
                    <label class="variant-label">SIZE</label>
                    <div class="size-options" id="sizeOptions">
                        ${productData.sizes
                          .map(
                            (size) => `
                            <button class="size-option ${
                              size === selectedSize ? "selected" : ""
                            }" 
                                    data-size="${size}">${size}</button>
                        `
                          )
                          .join("")}
                    </div>
                </div>

                <!-- Quantity Selection -->
                <div class="quantity-section">
                    <label class="variant-label">QUANTITY</label>
                    <div class="quantity-selector">
                        <button class="quantity-btn" id="decreaseQty" aria-label="Decrease quantity">−</button>
                        <input type="number" class="quantity-input" id="quantityInput" value="1" min="1" readonly aria-label="Quantity">
                        <button class="quantity-btn" id="increaseQty" aria-label="Increase quantity">+</button>
                    </div>
                    <div class="stock-info" id="stockInfo"></div>
                </div>

                <!-- Add to Cart -->
                <button class="add-to-cart-btn" id="addToCartBtn">ADD TO CART</button>

                <!-- Description -->
                <div class="description-section">
                    <button class="description-toggle" id="descriptionToggle">
                        <span>DESCRIPTION</span>
                        <span class="toggle-icon">▼</span>
                    </button>
                    <div class="description-content" id="descriptionContent">
                        <p>${productData.description}</p>
                        
                        <h3 style="margin-top: 1rem; margin-bottom: 0.5rem; font-size: 0.95rem; font-weight: 600;">Fabrication</h3>
                        <ul>
                            ${productData.fabrication
                              .map((item) => `<li>${item}</li>`)
                              .join("")}
                        </ul>
                        
                        <h3 style="margin-top: 1rem; margin-bottom: 0.5rem; font-size: 0.95rem; font-weight: 600;">Size & Fit</h3>
                        <ul>
                            ${productData.sizeAndFit
                              .map((item) => `<li>${item}</li>`)
                              .join("")}
                        </ul>
                    </div>
                </div>
            `;

  // Get references to dynamically created elements
  colorOptions = document.querySelectorAll(".color-option");
  sizeOptions = document.querySelectorAll(".size-option");
  quantityInput = document.getElementById("quantityInput");
  decreaseQtyBtn = document.getElementById("decreaseQty");
  increaseQtyBtn = document.getElementById("increaseQty");
  addToCartBtn = document.getElementById("addToCartBtn");
  productPrice = document.getElementById("productPrice");
  stockInfo = document.getElementById("stockInfo");
  selectedColorText = document.getElementById("selectedColor");
  productTitle = document.querySelector(".product-title");
  productTitleColor = document.querySelector(".product-title-color");
  descriptionToggle = document.getElementById("descriptionToggle");
  descriptionContent = document.getElementById("descriptionContent");
}

// Setup Event Listeners
function setupEventListeners() {
  // Color selection
  colorOptions.forEach((option) => {
    option.addEventListener("click", () => {
      colorOptions.forEach((opt) => opt.classList.remove("selected"));
      option.classList.add("selected");
      selectedColor = option.dataset.color;
      selectedColorText.textContent = selectedColor.toUpperCase();
      updateProduct();
    });
  });

  // Size selection
  sizeOptions.forEach((option) => {
    option.addEventListener("click", () => {
      if (!option.disabled) {
        sizeOptions.forEach((opt) => opt.classList.remove("selected"));
        option.classList.add("selected");
        selectedSize = option.dataset.size;
        updateProduct();
      }
    });
  });

  // Quantity controls
  decreaseQtyBtn.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      quantityInput.value = quantity;
      updateQuantityButtons();
    }
  });

  increaseQtyBtn.addEventListener("click", () => {
    const variant = getCurrentVariant();
    if (quantity < variant.stock) {
      quantity++;
      quantityInput.value = quantity;
      updateQuantityButtons();
    }
  });

  quantityInput.addEventListener("change", (e) => {
    const variant = getCurrentVariant();
    let value = parseInt(e.target.value);

    if (isNaN(value) || value < 1) {
      value = 1;
    } else if (value > variant.stock) {
      value = variant.stock;
    }

    quantity = value;
    quantityInput.value = value;
    updateQuantityButtons();
  });

  // Add to cart
  addToCartBtn.addEventListener("click", addToCart);

  // Description toggle
  descriptionToggle.addEventListener("click", () => {
    descriptionContent.classList.toggle("active");
    descriptionToggle.querySelector(".toggle-icon").classList.toggle("active");
  });

  // Cart sidebar
  cartBtn.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);
}

// Get current variant
function getCurrentVariant() {
  const variantKey = `${selectedColor}-${selectedSize}`;
  return productData.variants[variantKey];
}

// Update product display
function updateProduct() {
  const variant = getCurrentVariant();

  // Update meta tags when variant changes
  updateMetaTags();

  // Update title with selected color
  productTitleColor.textContent = selectedColor.toUpperCase();

  // Update price
  if (variant.originalPrice) {
    productPrice.innerHTML = `
                    <span class="price-original">$${variant.originalPrice.toFixed(
                      2
                    )}</span>
                    <span class="price-sale">$${variant.price.toFixed(2)}</span>
                `;
  } else {
    productPrice.innerHTML = `<span class="price-current">$${variant.price.toFixed(
      2
    )}</span>`;
  }

  // Update stock info
  if (variant.stock === 0) {
    stockInfo.innerHTML = '<span class="stock-out">Out of stock</span>';
    addToCartBtn.disabled = true;
    addToCartBtn.textContent = "OUT OF STOCK";
  } else if (variant.stock <= 5) {
    stockInfo.innerHTML = `<span class="stock-low">Only ${variant.stock} left in stock</span>`;
    addToCartBtn.disabled = false;
    addToCartBtn.textContent = "ADD TO CART";
  } else {
    stockInfo.innerHTML = `<span>${variant.stock} in stock</span>`;
    addToCartBtn.disabled = false;
    addToCartBtn.textContent = "ADD TO CART";
  }

  // Reset quantity to 1
  quantity = 1;
  quantityInput.value = 1;

  // Update size options availability
  sizeOptions.forEach((option) => {
    const size = option.dataset.size;
    const variantKey = `${selectedColor}-${size}`;
    const sizeVariant = productData.variants[variantKey];

    if (sizeVariant.stock === 0) {
      option.disabled = true;
    } else {
      option.disabled = false;
    }
  });

  // Update main image
  const colorImages = productData.colorImages[selectedColor];
  image1.src = colorImages[0];
  image1.alt = `${productData.vendor} ${
    productData.title
  } ${selectedColor.toUpperCase()} - Front View`;
  image2.src = colorImages[1];
  image2.alt = `${productData.vendor} ${
    productData.title
  } ${selectedColor.toUpperCase()} - Back View`;
  image3.src = colorImages[2];
  image3.alt = `${productData.vendor} ${
    productData.title
  } ${selectedColor.toUpperCase()} - Side Detail`;
  image4.src = colorImages[3];
  image4.alt = `${productData.vendor} ${
    productData.title
  } ${selectedColor.toUpperCase()} - Logo Detail`;

  updateQuantityButtons();
}

// Update quantity buttons state
function updateQuantityButtons() {
  const variant = getCurrentVariant();
  decreaseQtyBtn.disabled = quantity <= 1;
  increaseQtyBtn.disabled = quantity >= variant.stock;
}

// Add to cart
function addToCart() {
  const variant = getCurrentVariant();

  if (variant.stock === 0) {
    return;
  }

  // Check if item already in cart
  const existingItemIndex = cart.findIndex(
    (item) => item.color === selectedColor && item.size === selectedSize
  );

  if (existingItemIndex > -1) {
    // Update quantity
    const newQuantity = cart[existingItemIndex].quantity + quantity;
    if (newQuantity <= variant.stock) {
      cart[existingItemIndex].quantity = newQuantity;
    } else {
      alert(`Only ${variant.stock} items available in stock`);
      return;
    }
  } else {
    // Add new item
    cart.push({
      id: `${productData.id}-${selectedColor}-${selectedSize}`,
      title: productData.title,
      vendor: productData.vendor,
      color: selectedColor,
      size: selectedSize,
      price: variant.price,
      originalPrice: variant.originalPrice,
      quantity: quantity,
      image: productData.colorImages[selectedColor][0],
      maxStock: variant.stock,
    });
  }

  updateCartDisplay();
  showSuccessMessage();
  openCart();
}

// Cart functions
function openCart() {
  cartSidebar.classList.add("active");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("active");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

function updateCartDisplay() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  cartCount.textContent = totalItems;
  cartItemCount.textContent = totalItems;
  cartTotal.textContent = `$${totalPrice.toFixed(2)}`;

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty">Your cart is empty</div>';
    cartFooter.style.display = "none";
  } else {
    cartItems.innerHTML = cart
      .map(
        (item, index) => `
                    <div class="cart-item">
                        <img src="${item.image}" alt="${
          item.title
        }" class="cart-item-image">
                        <div class="cart-item-details">
                            <div class="cart-item-title">${item.vendor} ${
          item.title
        }</div>
                            <div class="cart-item-variant">${item.color.toUpperCase()} / ${
          item.size
        }</div>
                            ${
                              item.originalPrice
                                ? `<div class="cart-item-price">
                                    <span style="text-decoration: line-through; color: #757575; margin-right: 0.5rem;">$${item.originalPrice.toFixed(
                                      2
                                    )}</span>
                                    <span style="color: #d32f2f;">$${item.price.toFixed(
                                      2
                                    )}</span>
                                </div>`
                                : `<div class="cart-item-price">$${item.price.toFixed(
                                    2
                                  )}</div>`
                            }
                        </div>
                        <div class="cart-item-actions">
                            <button class="cart-item-remove" onclick="removeFromCart(${index})">Remove</button>
                            <div class="cart-item-quantity">
                                <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, -1)">−</button>
                                <input type="number" class="cart-qty-input" value="${
                                  item.quantity
                                }" readonly>
                                <button class="cart-qty-btn" onclick="updateCartQuantity(${index}, 1)">+</button>
                            </div>
                        </div>
                    </div>
                `
      )
      .join("");
    cartFooter.style.display = "block";
  }
}

function updateCartQuantity(index, change) {
  const item = cart[index];
  const newQuantity = item.quantity + change;

  if (newQuantity < 1) {
    removeFromCart(index);
    return;
  }

  if (newQuantity > item.maxStock) {
    alert(`Only ${item.maxStock} items available in stock`);
    return;
  }

  cart[index].quantity = newQuantity;
  updateCartDisplay();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartDisplay();
}

function showSuccessMessage() {
  successMessage.classList.add("show");
  setTimeout(() => {
    successMessage.classList.remove("show");
  }, 2000);
}

// Make functions globally accessible for inline event handlers
window.updateCartQuantity = updateCartQuantity;
window.removeFromCart = removeFromCart;

// Initialize app
init();
