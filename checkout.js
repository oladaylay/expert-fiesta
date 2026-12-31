// Flat delivery fees by area. Any area not listed here (including "Other") has no fixed
// fee — the customer is directed to WhatsApp to arrange delivery and payment instead.
const DELIVERY_FEES = {
  "Lekki": 4500,
  "Ikoyi": 5000,
  "Victoria Island": 5000,
  "Ajah": 4000,
  "Ikota": 4000,
  "Yaba": 6000,
  "Surulere": 6000
};

function renderCart() {
  const lines = getCartLines();
  const emptyState = document.getElementById("emptyCart");
  const cartTable = document.getElementById("cartTable");
  const checkoutForm = document.getElementById("checkoutFormSection");
  const deliverySummary = document.getElementById("deliverySummary");

  if (lines.length === 0) {
    emptyState.style.display = "block";
    cartTable.style.display = "none";
    checkoutForm.style.display = "none";
    deliverySummary.style.display = "none";
    document.getElementById("unsupportedAreaNote").style.display = "none";
    return;
  }

  emptyState.style.display = "none";
  cartTable.style.display = "table";
  checkoutForm.style.display = "grid";
  deliverySummary.style.display = "block";

  const body = document.getElementById("cartBody");
  body.innerHTML = lines.map(line => `
    <tr data-id="${line.product.id}">
      <td class="cart-product">
        ${line.product.photo
          ? `<img class="cart-thumb" src="${line.product.photo}" alt="${line.product.name}" loading="lazy">`
          : `<span class="cart-emoji">${line.product.image}</span>`}
        <div>
          <div class="cart-name">${line.product.name}</div>
          <div class="cart-unit">${line.product.unit} · ${formatNaira(line.product.price)}</div>
        </div>
      </td>
      <td>
        <div class="qty-stepper qty-stepper-sm">
          <button type="button" class="qty-btn" data-action="dec" aria-label="Decrease quantity">−</button>
          <input type="number" class="qty-input" aria-label="Quantity of ${line.product.name}" value="${line.qty}" min="1" inputmode="numeric">
          <button type="button" class="qty-btn" data-action="inc" aria-label="Increase quantity">+</button>
        </div>
      </td>
      <td class="cart-subtotal">${formatNaira(line.subtotal)}</td>
      <td><button type="button" class="remove-btn" aria-label="Remove item">✕</button></td>
    </tr>
  `).join("");

  body.querySelectorAll("tr").forEach(row => {
    const id = row.dataset.id;
    const input = row.querySelector(".qty-input");
    row.querySelector('[data-action="dec"]').addEventListener("click", () => {
      const next = Math.max(1, (parseInt(input.value, 10) || 1) - 1);
      input.value = next;
      updateCartQty(id, next);
      renderCart();
    });
    row.querySelector('[data-action="inc"]').addEventListener("click", () => {
      const next = (parseInt(input.value, 10) || 1) + 1;
      input.value = next;
      updateCartQty(id, next);
      renderCart();
    });
    input.addEventListener("change", () => {
      updateCartQty(id, parseInt(input.value, 10) || 1);
      renderCart();
    });
    row.querySelector(".remove-btn").addEventListener("click", () => {
      removeFromCart(id);
      renderCart();
    });
  });

  document.getElementById("cartTotal").textContent = formatNaira(getCartTotal());
  updateDeliverySummary();
}

function updateDeliverySummary() {
  const area = document.getElementById("areaSelect").value;
  const isUnsupported = area !== "" && !Object.prototype.hasOwnProperty.call(DELIVERY_FEES, area);
  const fee = DELIVERY_FEES[area];
  const subtotal = getCartTotal();

  document.getElementById("unsupportedAreaNote").style.display = isUnsupported ? "block" : "none";
  document.getElementById("deliveryFeeDisplay").textContent = fee !== undefined ? formatNaira(fee) : "—";
  document.getElementById("grandTotalDisplay").textContent = formatNaira(subtotal + (fee || 0));

  const payBtn = document.getElementById("payBtn");
  if (isPaystackConfigured()) {
    payBtn.disabled = isUnsupported;
    payBtn.textContent = isUnsupported ? "Chat with us on WhatsApp instead" : "Pay with Paystack";
  }
}

function showPaystackWarningIfNeeded() {
  const warning = document.getElementById("paystackWarning");
  const payBtn = document.getElementById("payBtn");
  if (!isPaystackConfigured()) {
    warning.style.display = "block";
    payBtn.disabled = true;
    payBtn.textContent = "Payments not yet configured";
  }
}

function showConfirmation(reference, total) {
  document.getElementById("checkoutFormSection").style.display = "none";
  document.getElementById("cartTable").style.display = "none";
  const confirmation = document.getElementById("orderConfirmation");
  confirmation.style.display = "block";
  document.getElementById("confirmationRef").textContent = reference;
  document.getElementById("confirmationTotal").textContent = formatNaira(total);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  showPaystackWarningIfNeeded();

  document.getElementById("areaSelect").addEventListener("change", updateDeliverySummary);

  const form = document.getElementById("checkoutForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!isPaystackConfigured()) {
      alert("Online payment isn't set up yet. Please contact Chow Republic directly to complete this order.");
      return;
    }

    const lines = getCartLines();
    if (lines.length === 0) return;

    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    const email = (data.get("email") || "").toString().trim();
    const address = (data.get("address") || "").toString().trim();
    const area = (data.get("area") || "").toString().trim();
    const business = (data.get("business") || "").toString().trim();
    const notes = (data.get("notes") || "").toString().trim();

    if (!Object.prototype.hasOwnProperty.call(DELIVERY_FEES, area)) {
      alert("We don't have a fixed delivery fee for \"" + area + "\" yet. Please chat with us on WhatsApp at +234 907 905 1194 to arrange delivery and payment for this order.");
      return;
    }

    const deliveryFee = DELIVERY_FEES[area];
    const subtotal = getCartTotal();
    const total = subtotal + deliveryFee;
    const itemsSummary = lines
      .map(l => `${l.qty} x ${l.product.name} (${formatNaira(l.subtotal)})`)
      .join("; ");

    const handler = PaystackPop.setup({
      key: PAYSTACK_PUBLIC_KEY,
      email: email,
      amount: Math.round(total * 100), // Paystack expects kobo
      currency: "NGN",
      ref: "CR-" + Date.now(),
      metadata: {
        custom_fields: [
          { display_name: "Customer Name", variable_name: "customer_name", value: name },
          { display_name: "Phone", variable_name: "phone", value: phone },
          { display_name: "Delivery Address", variable_name: "address", value: address },
          { display_name: "Delivery Area", variable_name: "delivery_area", value: area },
          { display_name: "Delivery Fee", variable_name: "delivery_fee", value: formatNaira(deliveryFee) },
          { display_name: "Business Name", variable_name: "business", value: business || "N/A" },
          { display_name: "Notes", variable_name: "notes", value: notes || "N/A" },
          { display_name: "Order Items", variable_name: "order_items", value: itemsSummary }
        ]
      },
      callback: function (response) {
        clearCart();
        showConfirmation(response.reference, total);
      },
      onClose: function () {
        // Customer closed the payment popup without paying — cart is left intact.
      }
    });
    handler.openIframe();
  });
});
