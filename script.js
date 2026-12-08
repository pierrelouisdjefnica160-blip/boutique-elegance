// NUMERO WHATSAPP DE LA BOUTIQUE
const WHATSAPP_NUMBER = "50931587454";

// LISTE DES PRODUITS
const products = [
  {
    id: 1,
    name: "Robe Élégante",
    category: "Vêtements",
    price: 2500,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Robe de Soirée Royale",
    category: "Vêtements",
    price: 3800,
    image: "https://images.unsplash.com/photo-1793871914021-db69a6ba2e41?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Collier Saphir & Or",
    category: "Bijoux",
    price: 1650,
    image: "https://images.unsplash.com/photo-1767921482419-d2d255b5b700?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Parure Dorée Prestige",
    category: "Bijoux",
    price: 2200,
    image: "https://images.unsplash.com/photo-1787769500023-197fa5921f43?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    name: "Collection Bijoux Fins",
    category: "Bijoux",
    price: 1400,
    image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    name: "Montre Luxe Dorée",
    category: "Bijoux",
    price: 3500,
    image: "https://images.unsplash.com/photo-1774110252997-2557d3c6aaf2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    name: "Sac à Main Chic",
    category: "Accessoires",
    price: 1800,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    name: "Chaussures Mode",
    category: "Accessoires",
    price: 3200,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80"
  }
];

// PANIER (SAUVEGARDÉ)
let cart = JSON.parse(localStorage.getItem("boutique_elegance_cart")) || [];
let currentCategory = "all";

function saveCart() {
  localStorage.setItem("boutique_elegance_cart", JSON.stringify(cart));
}

// AFFICHER LES PRODUITS
function displayProducts(category = "all") {
  const grid = document.getElementById("productsGrid");
  const filtered = category === "all"
    ? products
    : products.filter(p => p.category === category);

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      <img src="${product.image}" alt="${product.name}" loading="lazy">
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3>${product.name}</h3>
        <p class="price">${product.price.toLocaleString("fr-FR")} G</p>
        <button class="add-button" data-id="${product.id}">
          Ajouter au panier
        </button>
      </div>
    </article>
  `).join("");
}

// AJOUTER AU PANIER
function addToCart(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  saveCart();
  updateCart();
}

// MODIFIER QUANTITÉ
function changeQuantity(id, delta) {
  const item = cart.find(p => p.id === id);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter(p => p.id !== id);
  }

  saveCart();
  updateCart();
}

// AFFICHER LE PANIER
function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent =
    total.toLocaleString("fr-FR") + " G";

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Votre panier est vide.</p>";
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <strong>${item.name}</strong>
        <p>${item.quantity} x ${item.price.toLocaleString("fr-FR")} G</p>
        <div class="cart-controls">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">-</button>
          <span>${item.quantity}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="remove-button" data-action="remove" data-id="${item.id}">
        Supprimer
      </button>
    </div>
  `).join("");
}

// ÉVÉNEMENTS PRODUITS & PANIER
document.getElementById("productsGrid").addEventListener("click", (event) => {
  const btn = event.target.closest(".add-button");
  if (!btn) return;

  addToCart(Number(btn.dataset.id));

  const cartBtn = document.getElementById("cartButton");
  cartBtn.classList.remove("bump");
  void cartBtn.offsetWidth;
  cartBtn.classList.add("bump");
});

document.getElementById("cartItems").addEventListener("click", (event) => {
  const btn = event.target.closest("button");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

  if (action === "inc") changeQuantity(id, 1);
  if (action === "dec") changeQuantity(id, -1);
  if (action === "remove") {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCart();
  }
});

// FILTRES CATÉGORIES
document.getElementById("categoryFilters").addEventListener("click", (event) => {
  const btn = event.target.closest(".filter-btn");
  if (!btn) return;

  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentCategory = btn.dataset.category;
  displayProducts(currentCategory);
});

// OUVRIR ET FERMER LE MENU GAUCHE
const menuOverlay = document.getElementById("menuOverlay");
document.getElementById("menuButton").addEventListener("click", () => {
  menuOverlay.classList.add("active");
});
document.getElementById("closeMenu").addEventListener("click", () => {
  menuOverlay.classList.remove("active");
});
menuOverlay.addEventListener("click", (e) => {
  if (e.target === menuOverlay || e.target.classList.contains("drawer-link")) {
    menuOverlay.classList.remove("active");
  }
});

// OUVRIR ET FERMER LE PANIER
const overlay = document.getElementById("cartOverlay");
document.getElementById("cartButton").addEventListener("click", () => {
  overlay.classList.add("active");
});
document.getElementById("closeCart").addEventListener("click", () => {
  overlay.classList.remove("active");
});

// COMMANDER SUR WHATSAPP AVEC NOM + ADRESSE
function checkout() {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  const name = document.getElementById("customerName").value.trim();
  const address = document.getElementById("customerAddress").value.trim();

  if (!name || !address) {
    alert("Veuillez entrer votre nom et votre adresse de livraison.");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  let message = "Bonjour Boutique Élégance ! Voici ma commande :\n\n";
  message += `Client : ${name}\n`;
  message += `Livraison : ${address}\n\n`;

  cart.forEach(item => {
    message += `• ${item.name} x ${item.quantity} = ${(item.price * item.quantity).toLocaleString("fr-FR")} G\n`;
  });

  message += `\nTOTAL : ${total.toLocaleString("fr-FR")} G`;
  message += "\n\nMerci de me confirmer la disponibilité.";

  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank");
}

document.getElementById("checkoutButton").addEventListener("click", checkout);

// CONTACT WHATSAPP
document.getElementById("contactWhatsApp").addEventListener("click", (event) => {
  event.preventDefault();
  window.open("https://wa.me/" + WHATSAPP_NUMBER, "_blank");
});

// ANIMATION TEXTE MOT PAR MOT (HERO)
function animateWords(selector, startDelay, stepDelay) {
  const el = document.querySelector(selector);
  if (!el) return startDelay;

  let delay = startDelay;
  const nodes = Array.from(el.childNodes);
  el.innerHTML = "";

  nodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = node.textContent.split(/(\s+)/);
      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          el.appendChild(document.createTextNode(" "));
        } else {
          const span = document.createElement("span");
          span.className = "word-reveal";
          span.style.animationDelay = `${delay.toFixed(2)}s`;
          span.textContent = part;
          el.appendChild(span);
          delay += stepDelay;
        }
      });
    } else {
      el.appendChild(node.cloneNode(true));
    }
  });

  return delay;
}

const nextDelay = animateWords(".hero-content h1", 0.2, 0.12);
animateWords(".hero-content > p:not(.subtitle)", nextDelay + 0.08, 0.05);

// INITIALISATION
displayProducts();
updateCart();

// ANIMATION SCROLL
const revealElements = document.querySelectorAll(".section-heading, .about, .contact");
revealElements.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => observer.observe(el));
