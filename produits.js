// 1. Les données des produits
const products = [
    {
        id: "drink",
        category: "hot-drinks",
        name: "Café Crème La Grotte",
        image: "./images/drinks.png",
        model3D: "./models/caffe_latte_cup.glb",
        price: "6,500 DT",
        description: "Espresso arabica velouté, lait fermier onctueux et note de caramel doré.",
        nameKey: "p1_name",
        descriptionKey: "p1_desc"
    },

    {
        id: "coffee",
        category: "hot-drinks",
        name: "Café Espresso",
        image: "./images/express.jpg",
        model3D: "./models/express.glb",
        price: "4,000 DT",
        description: "Un espresso intense et aromatique.",
        nameKey: "p2_name",
        descriptionKey: "p2_desc"
    },
{
        id: "juice_01",
        category: "cold-drinks",
        name: "Jus de frais",
        image: "./images/decdzsz.png.png",
        model3D: "./models/jus_la_grotte.glb",
        price: "7,000 DT",
        description: "Jus d'orange frais et naturel.",
        nameKey: "p3_name",
        descriptionKey: "p3_desc"
    },
    {
        id: "chocolate_01",
        category: "hot-drinks",
        name: "Chocolat Chaud",
        image: "./images/choc.png",
        model3D: "./models/hot_chocolate.glb",
        price: "6,000 DT",
        description: "Chocolat chaud crémeux et parfumé.",
        nameKey: "p4_name",
        descriptionKey: "p4_desc"
    }
];
let currentCategory = "all";


// 2. Fonction pour sécuriser les textes HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}


// 3. Notre composant ProductCard
function ProductCard(product) {

    return `
        <article
            id="${escapeHTML(product.id)}"
            data-category="${escapeHTML(product.category)}"
            data-name="${escapeHTML(product.name)}"
            class="product-card bg-surface-bright rounded-lg border border-outline-variant overflow-hidden flex flex-col"
        >

            <div
                class="h-44 w-full bg-surface-container-low overflow-hidden relative"
                data-action="preview"
                data-product-id="${escapeHTML(product.id)}"
                style="cursor: pointer;"
            >

              <img
    src="${escapeHTML(product.image)}"
    alt="${escapeHTML(product.name)}"
   class="block w-full h-44 object-cover object-center">

                <button
                    type="button"
                    data-action="preview"
                    data-product-id="${escapeHTML(product.id)}"
                    class="absolute top-3 left-3 bg-surface-bright text-on-surface px-2.5 py-1 rounded-full font-body text-label-sm border border-outline-variant animate-click-hint"
                >
                    <span class="material-symbols-outlined text-title-md" aria-hidden="true">
                        3d_rotation
                    </span>

                    <span data-i18n="btn_3d">3D</span>
                </button>

            </div>

            <div class="p-gutter-md flex flex-col gap-gutter-md">

                <div class="flex flex-col gap-gutter-xs">

                    <header class="flex items-baseline justify-between gap-gutter-sm">

                        <h2
                            data-i18n="${escapeHTML(product.nameKey)}"
                            class="font-body text-title-lg text-on-surface">
                            ${escapeHTML(product.name)}
                        </h2>

                        <span class="font-body text-label-lg text-primary tabular-nums shrink-0">
                            ${escapeHTML(product.price)}
                        </span>

                    </header>

                    <p
                        data-i18n="${escapeHTML(product.descriptionKey)}"
                        class="font-body text-body-md text-on-surface-variant text-pretty"
                    >
                        ${escapeHTML(product.description)}
                    </p>

                </div>

            </div>

        </article>
    `;
}


// 4. Afficher tous les produits
const productsContainer = document.getElementById("products-grid");

function displayProducts() {
    productsContainer.innerHTML = products.map(ProductCard).join("");
}

displayProducts();
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", filterProducts);


// 5. Gérer le clic pour ouvrir la visualisation 3D
productsContainer.addEventListener("click", function(event) {

    const action = event.target.closest('[data-action="preview"]');

    if (!action) return;

    const productId = action.dataset.productId;

    const product = products.find(p => p.id === productId);

    if (product) {
    openPreview(product.name, "3D", product.model3D);
}

});
    // Ouverture directe sur une catégorie (depuis l'accueil ou un QR code)
function applyUrlCategory() {
  const params = new URLSearchParams(location.search);
  const cat = params.get('cat') || location.hash.replace('#', '');
  if (cat && document.querySelector(`.cat-chip[data-cat="${cat}"]`)) {
    selectCategory(cat, false);
  }
}

document.addEventListener('DOMContentLoaded', applyUrlCategory);
window.addEventListener('hashchange', applyUrlCategory);

    function selectCategory(cat, scroll = true) {
  currentCategory = cat;
  document.querySelectorAll('.cat-chip').forEach((chip) => {
    const isSelected = chip.getAttribute('data-cat') === cat;
    chip.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    chip.className = isSelected
      ? 'cat-chip shrink-0 inline-flex items-center gap-gutter-xs bg-primary text-on-primary px-gutter-md py-1.5 rounded-full font-body text-label-md transition-colors duration-state-change'
      : 'cat-chip shrink-0 inline-flex items-center gap-gutter-xs bg-surface-container-low text-on-surface border border-outline-variant px-gutter-md py-1.5 rounded-full font-body text-label-md transition-colors duration-state-change hover:bg-surface-container';
  });
  // La barre sticky n'est plus active quand on choisit une chip
  setActiveTab(null);
  filterProducts();
  if (scroll) {
    document.getElementById('products-grid')
      .scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
// Chaque onglet de la barre sticky regroupe plusieurs catégories
const TAB_GROUPS = {
  all: null,
  drinks: ['hot-drinks', 'cold-drinks', 'fresh-juices'],
  food: ['food-snacks'],
  desserts: ['desserts', 'cakes']
};

function setActiveTab(tab) {
  document.querySelectorAll('[data-filter-tab]').forEach((btn) => {
    const active = btn.dataset.filterTab === tab;
    btn.classList.toggle('bg-primary', active);
    btn.classList.toggle('text-on-primary', active);
    btn.classList.toggle('text-on-surface-variant', !active);
  });
}

document.querySelectorAll('[data-filter-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.dataset.filterTab;
    const group = TAB_GROUPS[tab];

    if (!group) {
      selectCategory('all');
      setActiveTab('all');
      return;
    }
    // Si le groupe n'a qu'une catégorie, on réutilise selectCategory
    if (group.length === 1) {
      selectCategory(group[0]);
      setActiveTab(tab);
      return;
    }
    // Groupe de plusieurs catégories : filtre personnalisé
    currentCategory = group;
    document.querySelectorAll('.cat-chip').forEach(c => {
      c.setAttribute('aria-pressed', 'false');
    });
    filterProducts();
    setActiveTab(tab);
    document.getElementById('products-grid')
      .scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

   

function filterProducts() {
    const searchInput = document.getElementById("search-input");
    const emptyEl = document.getElementById("empty-state");
    const countEl = document.getElementById("results-count");

    const query = searchInput.value.trim().toLowerCase();
    const cards = document.querySelectorAll(".product-card");

    let visibleCount = 0;

    cards.forEach(card => {
        const cat = card.dataset.category;
        const name = card.dataset.name.toLowerCase();
        const description = card.textContent.toLowerCase();

        const matchesCat =
            currentCategory === "all" ||
            (Array.isArray(currentCategory)
                ? currentCategory.includes(cat)
                : currentCategory === cat);

        const matchesSearch =
            name.includes(query) || description.includes(query);

        const isVisible = matchesCat && matchesSearch;

        card.hidden = !isVisible;

        if (isVisible) visibleCount++;
    });

    countEl.textContent =
        visibleCount + (visibleCount > 1
            ? " produits affichés"
            : " produit affiché");

    emptyEl.hidden = visibleCount > 0;
}

    function resetFilters() {
      document.getElementById('search-input').value = '';
      selectCategory('all');
    }

    function toggleNav() {
      const nav = document.getElementById('mobile-nav');
      const btn = document.getElementById('nav-toggle');
      const isHidden = nav.hasAttribute('hidden');
      if (isHidden) {
        nav.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        nav.setAttribute('hidden', '');
        btn.setAttribute('aria-expanded', 'false');
      }
    }

   
// Correspondance entre les produits et leurs modèles 3D
const productModels = {
  "Café Crème La Grotte": "models/cafe-creme.glb",
  "Thé Vert aux Pignons": "models/the-vert.glb",
  "Iced Caramel Latte": "models/iced-latte.glb",
  "Jus Orange & Grenade": "models/jus-orange.glb",
  "Fondant Chocolat Noir": "models/fondant-chocolat.glb",
  "Gâteau Chocolat Noisette": "models/gateau-noisette.glb",
  "Club Sandwich La Grotte": "models/club-sandwich.glb"
};

// Ouverture de la popup 3D ou de l'expérience AR
// Ouverture de la popup 3D ou de l'expérience AR
function openPreview(title, mode, modelPath) {

    // Vérifier si le produit possède un modèle 3D
    if (!modelPath) {
        alert("Modèle 3D indisponible pour ce produit.");
        return;
    }

    // Mode AR
    if (mode === "AR") {
        window.location.href =
            "visualiser_ar.html?produit=" +
            encodeURIComponent(title);
        return;
    }

    // Mode 3D
    const modal = document.getElementById("preview-modal");
    const viewer = document.getElementById("product-viewer");
    const modalTitle = document.getElementById("modal-title");
    const status = document.getElementById("viewer-status");

    modalTitle.textContent = title;
    status.textContent = "Chargement du modèle 3D...";

    viewer.src = modelPath;

    modal.removeAttribute("hidden");
}

// Fermeture de la popup
function closePreview() {
  const modal = document.getElementById("preview-modal");
  const viewer = document.getElementById("product-viewer");

  modal.setAttribute("hidden", "");
  viewer.pause();
  viewer.removeAttribute("src");
}

// État du chargement du modèle
document.getElementById("product-viewer")
  .addEventListener("load", () => {
    document.getElementById("viewer-status").textContent =
      "Modèle chargé ! Faites glisser pour le tourner.";
  });

document.getElementById("product-viewer")
  .addEventListener("error", () => {
    document.getElementById("viewer-status").textContent =
      "Erreur : impossible de charger le modèle 3D.";
  });
