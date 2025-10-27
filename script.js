const products = [
  { id: 1, name: "Nike Air Max", price: 250, img: "images/product1.jpg" },
  { id: 2, name: "Adidas UltraBoost", price: 320, img: "images/product2.jpg" },
  { id: 3, name: "Puma RS-X", price: 280, img: "images/product3.jpg" },
  { id: 4, name: "New Balance 574", price: 300, img: "images/product4.jpg" }
];

// Load product grid
function loadProducts() {
  const container = document.getElementById("productList");
  container.innerHTML = products.map(p => `
    <div class="product-card" onclick="viewProduct(${p.id})">
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>RM ${p.price}</p>
    </div>
  `).join("");
}

// Search function
function filterProducts() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  const container = document.getElementById("productList");
  container.innerHTML = filtered.map(p => `
    <div class="product-card" onclick="viewProduct(${p.id})">
      <img src="${p.img}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>RM ${p.price}</p>
    </div>
  `).join("");
}

if (document.getElementById("productList")) loadProducts();
