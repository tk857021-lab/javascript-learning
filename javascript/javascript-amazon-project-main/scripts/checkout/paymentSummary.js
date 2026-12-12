import { cart, calculateCartQuantity } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { getDeliverOption } from "../../data/deliverOption.js";
import { formatCurrency } from "../utils/money.js";

export function renderPaymentSummary() {
  let productPriceCents = 0;
  let shippingPriceCents = 0;

  cart.forEach((cartItem) => {
    const product = getProduct(cartItem.productId);

    if (!product) return; // skip items that no longer exist

    productPriceCents += product.priceCents * cartItem.quantity;

    const deliveryOption = getDeliverOption(cartItem.deliverOptionId);
    shippingPriceCents += deliveryOption.priceCent;
  });

  const totalPriceBeforeTax = shippingPriceCents + productPriceCents;
  const percentOfTax = totalPriceBeforeTax / 10;
  const totalPriceAfterTax = totalPriceBeforeTax + percentOfTax;

  const paymentHTML = `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (${calculateCartQuantity()}):</div>
      <div class="payment-summary-money">$${formatCurrency(productPriceCents)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money">$${formatCurrency(shippingPriceCents)}</div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">$${formatCurrency(totalPriceBeforeTax)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">$${formatCurrency(percentOfTax)}</div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money">$${formatCurrency(totalPriceAfterTax)}</div>
    </div>

    <button class="place-order-button button-primary">
      Place your order
    </button>`;

  document.querySelector('.js-payment-summary').innerHTML = paymentHTML;
}