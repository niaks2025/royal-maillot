window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-4WKDDYGX79');

const analyticsScript = document.createElement("script");
analyticsScript.async = true;
analyticsScript.src = "https://www.googletagmanager.com/gtag/js?id=G-4WKDDYGX79";
document.head.appendChild(analyticsScript);

const whatsappNumber = "242068123942";

const products = [
  {
    name: "Maillot FC Barcelone domicile",
    category: "Barça",
    price: 9000,
    image: "images/barca-domicile.jpg",
    available: true,
    description: "Maillot du FC Barcelone, modèle domicile, nouvelle collection."
  },
  {
    name: "Maillot FC Barcelone violet",
    category: "Barça",
    price: 9000,
    image: "images/barca-violet.jpg",
    available: true,
    description: "Maillot violet du FC Barcelone avec détails dorés."
  },
  {
    name: "Maillot Real Madrid blanc",
    category: "Real Madrid",
    price: 9000,
    image: "images/real-madrid.jpg",
    available: true,
    description: "Maillot blanc du Real Madrid, style classique."
  },
  {
    name: "Maillot coré coupe du monde  violet",
    category: "Corée",
    price: 9000,
    image: "images/coree.jpg",
    available: true,
    description: "Maillot violet de la coré avec finition moderne."
  },
  {
    name: "Maillot japon stylée",
    category: "Japon",
    price: 9000,
    image: "images/japon-style.jpg",
    available: true,
    description: "Maillot du Japon avec motifs tradtionnels japonais."
  },
  {
    name: "Maillot Japon blanc",
    category: "Japon",
    price: 9000,
    image: "images/japon-blanc.jpg",
    available: true,
    description: "Maillot blanc du Japon avec motifs traditionnels japonais."
  },
  {
    name: "Maillot Italie design spécial",
    category: "Italie",
    price: 9000,
    image: "images/italie.jpg",
    available: true,
    description: "Maillot vert de l'Italie avec motifs artistiques."
  },
  {
    name: "Maillot dragon personnalisé",
    category: "Design",
    price: 9000,
    image: "images/japon-dragon.jpg",
    available: true,
    description: "Maillot design dragon, disponible avec personnalisation."
  },
  {
    name: "Maillot du brésil",
    category: "Brésil",
    price: 9000,
    image: "images/bresil.jpg",
    available: true,
    description: "Maillot bresil chil."
  },
  {
    name: "Maillot d'angleterre de la coupe du monde 2026",
    category: "Angleterre",
    price: 9000,
    image: "images/angleterre.jpg",
    available: true,
    description: "Maillot d'angleterre."
  },
];

const productList = document.getElementById("productList");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const productCount = document.getElementById("productCount");

function displayProducts() {
  const search = searchInput.value.toLowerCase();
  const category = categorySelect.value;

  const filtered = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(search);
    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  productList.innerHTML = "";

  filtered.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product";

    const stockText = product.available ? "Disponible" : "Épuisé";
    const stockClass = product.available ? "" : "out";

    card.innerHTML = `
      <img class="product-image" src="${product.image}" alt="${product.name}">
      <div class="product-content">
        <h3>${product.name}</h3>
        <p class="category">${product.category}</p>
        <p class="price">${product.price.toLocaleString("fr-FR")} FCFA</p>
        <p class="stock ${stockClass}">● ${stockText}</p>

        <div class="product-actions">
          <button class="small-btn view-button" type="button">
            Voir
          </button>

          <button class="small-btn whatsapp whatsapp-button" type="button">
            WhatsApp
          </button>
        </div>
      </div>
    `;

    productList.appendChild(card);

    card.querySelector(".view-button").addEventListener("click", () => {
      openModal(product);
    });
    card.querySelector(".whatsapp-button").addEventListener("click", () => {
      orderProduct(product);
    });

    setTimeout(() => {
      card.classList.add("visible");
    }, index * 100);
  });

  productCount.textContent = filtered.length;
}

function orderProduct(product) {
  const message =
    `Bonjour Royal N,%0A%0A` +
    `Je souhaite commander : ${product.name}%0A` +
    `Prix : ${product.price.toLocaleString("fr-FR")} FCFA%0A` +
    `Pouvez-vous me confirmer la disponibilité et les tailles ?`;

  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
}

function openModal(product) {
  document.getElementById("modalTitle").textContent = product.name;
  document.getElementById("modalImage").src = product.image;
  document.getElementById("modalDescription").textContent =
    `${product.description} Prix : ${product.price.toLocaleString("fr-FR")} FCFA.`;

  document.getElementById("modalWhatsapp").href =
    `https://wa.me/${whatsappNumber}?text=Bonjour%20Royal%20N%2C%20je%20suis%20intéressé%20par%20le%20${encodeURIComponent(product.name)}.`;

  document.getElementById("modal").classList.add("active");
}

function closeModal() {
  document.getElementById("modal").classList.remove("active");
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
}

searchInput.addEventListener("input", displayProducts);
categorySelect.addEventListener("change", displayProducts);

document.getElementById("modal").addEventListener("click", function(event) {
  if (event.target === this) {
    closeModal();
  }
});

displayProducts();
