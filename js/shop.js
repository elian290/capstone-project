// Akos Shito House: product filter for the shop page
// Filters jars by heat level and by a search word, together.

const filterButtons = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("product-search");
const products = document.querySelectorAll("#product-grid .product-card");
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");

let activeHeat = "all";

function updateProducts() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let shown = 0;

  products.forEach((card) => {
    const heatLevels = card.dataset.heat.split(" ");
    const text = card.textContent.toLowerCase();

    const matchesHeat = activeHeat === "all" || heatLevels.includes(activeHeat);
    const matchesSearch = searchTerm === "" || text.includes(searchTerm);
    const visible = matchesHeat && matchesSearch;

    card.hidden = !visible;
    if (visible) shown++;
  });

  resultCount.textContent = `Showing ${shown} ${shown === 1 ? "jar" : "jars"}`;
  emptyState.hidden = shown !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeHeat = button.dataset.filter;

    filterButtons.forEach((btn) => {
      const isActive = btn === button;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    updateProducts();
  });
});

searchInput.addEventListener("input", updateProducts);
