// NUMERO WHATSAPP DE LA BOUTIQUE
// Remplacez par votre numéro avec indicatif 509
const WHATSAPP_NUMBER = "59031587454";

// LISTE DES PRODUITS
const products = [
  {
    id: 1,
    name: "Robe Élégante",
    price: 2500,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    name: "Sac à Main",
    price: 1800,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    name: "Lunettes Chic",
    price: 900,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    name: "Chaussures Mode",
    price: 3200,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=700&q=80"
  }
];

// PANIER
let cart = [];

// AFFICHER LES PRODUITS
function displayProducts() {
  const grid = document.getElementById("productsGrid");

  grid.innerHTML = products.map(product => `
    <article class="product-card">
      <img src="${product.image}"
           alt="${product.name}"
           loading="lazy">

      <div class="product-info">
        <h3>${product.name}</h3>

        <p class="price">
          ${product.price.toLocaleString("fr-FR")} G
        </p>

        <button class="add-button"
          onclick="addToCart(${product.id})">
          Ajouter au panier
        </button>
      </div>
    </article>
  `).join("");
}

// AJOUTER AU PANIER
function addToCart(id) {
  const product = products.find(item => item.id === id);

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();
}

// AFFICHER LE PANIER
function updateCart() {
  const cartItems = document.getElementById("cartItems");

  const count = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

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
      </div>

      <button class="remove-button"
        onclick="removeFromCart(${item.id})">
        Supprimer
      </button>
    </div>
  `).join("");
}

// SUPPRIMER UN PRODUIT
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// OUVRIR ET FERMER LE PANIER
const overlay = document.getElementById("cartOverlay");

document.getElementById("cartButton").addEventListener("click", () => {
  overlay.classList.add("active");
});

document.getElementById("closeCart").addEventListener("click", () => {
  overlay.classList.remove("active");
});

// COMMANDER SUR WHATSAPP
function checkout() {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Veuillez configurer le numéro WhatsApp de la boutique.");
    return;
  }

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  let message = "Bonjour Boutique Élégance ! Voici ma commande :\n\n";

  cart.forEach(item => {
    message += `${item.name} x ${item.quantity} = ${
      (item.price * item.quantity).toLocaleString("fr-FR")
    } G\n`;
  });

  message += `\nTOTAL : ${total.toLocaleString("fr-FR")} G`;
  message += "\n\nMerci de me confirmer la disponibilité.";

  const url = "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}

document.getElementById("checkoutButton")
  .addEventListener("click", checkout);

// CONTACT WHATSAPP
document.getElementById("contactWhatsApp").addEventListener("click", (event) => {
  event.preventDefault();

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Veuillez configurer le numéro WhatsApp de la boutique.");
    return;
  }

  window.open(
    "https://wa.me/" + WHATSAPP_NUMBER,
    "_blank"
  );
});

// INITIALISATION
displayProducts();
updateCart();

// ANIMATION SCROLL & BOUTON PANIER
const revealElements = document.querySelectorAll(
  ".section-heading, .product-card, .about, .contact"
);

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

document.getElementById("productsGrid").addEventListener("click", (event) => {
  if (event.target.classList.contains("add-button")) {
    const cartBtn = document.getElementById("cartButton");
    cartBtn.classList.remove("bump");
    void cartBtn.offsetWidth;
    cartBtn.classList.add("bump");
  }
});
