# Checkout / Payment Summary UI Upgrade — Runnable Project

Recreation of the uploaded **“CHECKOUT / PAYMENT SUMMARY UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Checkout UI
- White order summary card.
- Wireless Headphones / Black Edition product row.
- Product price: $89.00.
- Subtotal: $89.00.
- Shipping: $5.00.
- Tax (10%): $9.40.
- Total Amount: $103.40.
- Accepted payment labels: VISA and Mastercard.
- Blue Pay Now button.

### Premium Checkout UI
- Pale blue/white premium checkout panel.
- “Complete Your Order” heading and secure checkout note.
- Product image extracted from the supplied video.
- Wireless Headphones / Black Edition · Premium Audio.
- Quantity control with minus and plus buttons.
- Dynamic subtotal, shipping, 10% tax and total.
- Payment method selector: VISA, Mastercard, Card.
- Blue gradient Pay Now button.
- Green Payment Successful state.
- Secure/encrypted payment note.

## Functional behavior
- Quantity starts at 1.
- Plus increases quantity; minus decreases it but never below 1.
- Subtotal = $89 × quantity.
- Shipping = fixed $5.
- Tax = 10% of subtotal.
- Total = subtotal + shipping + tax.
- Payment method can be selected.
- Pay Now switches the button to Payment Successful and displays a demo message.
- Basic and Premium checkout cards are independently displayed.

**Payment is simulated only.** No payment gateway, card collection, order submission or real transaction is connected.

## Readable source code transcribed from the video

### HTML (visible premium product and quantity structure)

```html
<div class="premium-card">
  <div class="premium-header"></div>
  <div class="premium-product">
    <div class="premium-product-image"></div>
    <div class="premium-product-info"></div>
    <div class="quantity-control">
      <button class="qty-btn minus-btn">
        <i data-lucide="minus"></i>
      </button>
      <span class="quantity-value">1</span>
      <button class="qty-btn plus-btn">
        <i data-lucide="plus"></i>
      </button>
    </div>
  </div>
  <div class="premium-summary"></div>
  <div class="premium-payment"></div>
  <button class="premium-pay-btn"></button>
</div>
```

### CSS (legible on-screen portions)

```css
.premium-product {
  box-shadow: 0 8px 20px rgba(60, 80, 120, 0.06);
}

.premium-product-image {
  width: 65px;
  height: 65px;
  color: #627da9;
  background: linear-gradient(145deg, #edf2fa, #fff);
}

.quantity-control {
  background: #f2f5fb;
  border: 1px solid #e7edf7;
}

.qty-btn {
  width: 25px;
  height: 25px;
}

.qty-btn:hover {
  background: #617ca8;
}

.premium-pay-btn {
  background: linear-gradient(110deg, #557ac8, #7699d7);
}

.premium-pay-btn.is-success {
  background: linear-gradient(110deg, #269b76, #42bb91);
}
```

### JavaScript (visible source logic)

```js
plusBtn.addEventListener("click", () => {
  quantity++;
  updatePremiumPrice();
});

minusBtn.addEventListener("click", () => {
  if (quantity > 1) {
    quantity--;
    updatePremiumPrice();
  }
});
```

The readable code fragments, class names, colors, layout and pricing values are preserved. Remaining implementation is completed to reproduce the visible checkout interaction and make it runnable; this is not a byte-for-byte extraction of the creator's full original source.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
checkout-payment-summary-ui-upgrade-project/
├── index.html
├── README.md
├── assets/
│   └── wireless-headphones.jpg
├── css/
│   └── styles.css
└── js/
    └── app.js
```
