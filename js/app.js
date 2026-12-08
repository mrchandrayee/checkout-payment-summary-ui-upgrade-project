const UNIT_PRICE=89;
const SHIPPING=5;
const TAX_RATE=.10;
let quantity=1;
const quantityValue=document.querySelector("#quantityValue");
const subtotalEl=document.querySelector("#subtotal");
const shippingEl=document.querySelector("#shipping");
const taxEl=document.querySelector("#tax");
const totalEl=document.querySelector("#total");
const plusBtn=document.querySelector(".plus-btn");
const minusBtn=document.querySelector(".minus-btn");
const premiumPay=document.querySelector(".premium-pay-btn");
const money=value=>`$${value.toFixed(2)}`;
let selectedMethod="VISA";
function updatePremiumPrice(){
  const subtotal=UNIT_PRICE*quantity;
  const tax=subtotal*TAX_RATE;
  const total=subtotal+SHIPPING+tax;
  quantityValue.textContent=quantity;
  subtotalEl.textContent=money(subtotal);
  shippingEl.textContent=money(SHIPPING);
  taxEl.textContent=money(tax);
  totalEl.textContent=money(total);
  premiumPay.classList.remove("is-success");
  premiumPay.innerHTML='Pay Now <span>→</span>';
  document.querySelector(".premium-status").textContent="";
}
plusBtn.addEventListener("click",()=>{quantity++;updatePremiumPrice();});
minusBtn.addEventListener("click",()=>{if(quantity>1){quantity--;updatePremiumPrice();}});
document.querySelectorAll(".method").forEach(button=>{
  button.addEventListener("click",()=>{
    selectedMethod=button.dataset.method;
    document.querySelectorAll(".method").forEach(method=>{
      const active=method===button;
      method.classList.toggle("selected",active);
      method.setAttribute("aria-pressed",String(active));
    });
  });
});
document.querySelectorAll("[data-pay]").forEach(button=>{
  button.addEventListener("click",()=>{
    button.classList.add("is-success");
    button.innerHTML='Payment Successful <span>✓</span>';
    const status=document.querySelector(button.dataset.pay==="basic"?".basic-status":".premium-status");
    status.textContent=button.dataset.pay==="premium"
      ?`Demo payment completed with ${selectedMethod}. No real payment was processed.`
      :"Demo payment completed. No real payment was processed.";
  });
});
