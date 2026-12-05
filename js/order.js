// Akos Shito House: order form
// Validates each field, shows a live total, and pre-selects a jar
// when the visitor arrives from the shop page (order.html?product=shrimp).

const form = document.getElementById("order-form");
const productSelect = document.getElementById("product");
const quantityInput = document.getElementById("quantity");
const addressInput = document.getElementById("address");
const methodRadios = form.querySelectorAll('input[name="method"]');
const successMessage = document.getElementById("success-message");

const DELIVERY_FEE = 20;

// ---------- Pre-select a jar from the link ----------
const params = new URLSearchParams(window.location.search);
const requested = params.get("product");
if (requested && productSelect.querySelector(`option[value="${CSS.escape(requested)}"]`)) {
  productSelect.value = requested;
}

// ---------- Live order summary ----------
function getMethod() {
  return form.querySelector('input[name="method"]:checked').value;
}

function formatCedis(amount) {
  return `GH₵ ${amount}`;
}

function updateSummary() {
  const option = productSelect.selectedOptions[0];
  const price = Number(option.dataset.price || 0);
  const quantity = Math.max(0, parseInt(quantityInput.value, 10) || 0);
  const items = price * quantity;
  const delivery = getMethod() === "delivery" ? DELIVERY_FEE : 0;

  document.getElementById("summary-items").textContent = formatCedis(items);
  document.getElementById("summary-delivery").textContent = formatCedis(delivery);
  document.getElementById("summary-total").textContent = formatCedis(items + delivery);

  return { items, delivery, total: items + delivery };
}

productSelect.addEventListener("change", updateSummary);
quantityInput.addEventListener("input", updateSummary);

// Set everything up on page load
updateSummary();
