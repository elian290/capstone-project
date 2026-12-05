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

// ---------- Validation rules ----------
// Each rule returns an error message, or an empty string if the value is fine.
const rules = {
  name(value) {
    if (value.trim() === "") return "Please enter your name.";
    if (value.trim().length < 2) return "Your name looks too short.";
    return "";
  },
  phone(value) {
    const digits = value.replace(/[\s-]/g, "");
    if (digits === "") return "Please enter a phone number.";
    if (!/^(0\d{9}|\+?233\d{9})$/.test(digits)) {
      return "Enter a Ghana number like 024 123 4567 or +233 24 123 4567.";
    }
    return "";
  },
  email(value) {
    if (value.trim() === "") return ""; // optional
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      return "That email address doesn't look right.";
    }
    return "";
  },
  product(value) {
    return value === "" ? "Please choose a jar." : "";
  },
  quantity(value) {
    const number = Number(value);
    if (!Number.isInteger(number) || number < 1) return "Order at least 1 jar.";
    if (number > 20) return "For more than 20 jars, please call us.";
    return "";
  },
  address(value) {
    if (getMethod() !== "delivery") return "";
    if (value.trim().length < 10) return "Please give a full address so the rider can find you.";
    return "";
  },
};

function validateField(field) {
  const rule = rules[field.name];
  if (!rule) return true;

  const message = rule(field.value);
  const group = field.closest(".form-group");
  const errorEl = document.getElementById(`${field.id}-error`);

  errorEl.textContent = message;
  group.classList.toggle("invalid", message !== "");
  field.setAttribute("aria-invalid", String(message !== ""));
  return message === "";
}

// Check a field when the visitor leaves it, then re-check as they fix it
Object.keys(rules).forEach((name) => {
  const field = form.elements[name];
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") validateField(field);
  });
});

// ---------- Delivery address only matters for delivery ----------
function updateAddressField() {
  const needsAddress = getMethod() === "delivery";
  addressInput.required = needsAddress;
  document.querySelector('label[for="address"]').innerHTML = needsAddress
    ? 'Delivery address <span class="required" aria-hidden="true">*</span>'
    : 'Delivery address <span class="optional">(only for delivery)</span>';
  if (!needsAddress) validateField(addressInput);
}

methodRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    updateAddressField();
    updateSummary();
  });
});

productSelect.addEventListener("change", updateSummary);
quantityInput.addEventListener("input", updateSummary);

// ---------- Submit ----------
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const fields = Object.keys(rules).map((name) => form.elements[name]);
  const results = fields.map((field) => validateField(field));
  const firstInvalid = fields[results.indexOf(false)];

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const { total } = updateSummary();
  const jarName = productSelect.selectedOptions[0].textContent.replace(/\s*\(.*\)/, "");
  const firstName = form.elements.name.value.trim().split(" ")[0];
  const method = getMethod() === "delivery" ? "delivered to you" : "ready for pickup in Madina";

  successMessage.innerHTML = "";
  const heading = document.createElement("h2");
  heading.textContent = `Thank you, ${firstName}!`;
  const text = document.createElement("p");
  text.textContent = `We got your order for ${quantityInput.value} × ${jarName} (total ${formatCedis(total)}). ` +
    `We will call ${form.elements.phone.value.trim()} to confirm, and it will be ${method}.`;
  successMessage.append(heading, text);
  successMessage.hidden = false;
  successMessage.focus();

  form.reset();
  updateAddressField();
  updateSummary();
});

// Set everything up on page load
updateAddressField();
updateSummary();
