import { cart, removefromcart, calculateCartQuantity, updateQuantity, updataDeliveryOption } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { formatCurrency } from "../utils/money.js";
import dayjs  from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliverOptions, getDeliverOption } from '../../data/deliverOption.js';
import { renderPaymentSummary } from "./paymentSummary.js";


function deliverOptionHTML(matcingProduct, cartItem) {
  let HTML = '';

  deliverOptions.forEach((deliverOption) => {
    const today = dayjs();
    const deliverDay = today.add(deliverOption.deliverDays, 'days');
    const dateString = deliverDay.format('dddd, MMMM D');

    const priceString = deliverOption.priceCent === 0
      ? 'FREE'
      : `$${formatCurrency(deliverOption.priceCent)} -`;

    const isChecked = deliverOption.id === cartItem.deliverOptionId;

    HTML += `
      <div class="delivery-option js-delivery-option"
      data-product-id="${matcingProduct.id}"
      data-deliver-option-id="${deliverOption.id}">
        <input type="radio"
          ${isChecked ? 'checked' : ''}
          class="delivery-option-input"
          name="delivery-option-${matcingProduct.id}">
        <div>
          <div class="delivery-option-date">
            ${dateString}
          </div>
          <div class="delivery-option-price">
            ${priceString} Shipping
          </div>
        </div>
      </div>`;
  });

  return HTML;
}

function updateCartQuantity() {
  const element = document.querySelector('.js-return-to-home-link');
  if (element) {
    element.innerHTML = `${calculateCartQuantity()} items`;
  }
}

function updatePaymentItems() {
  const element = document.querySelector('.js-payment-items');
  if (element) {
    element.innerHTML = `<a href="amazon.html">Items (${calculateCartQuantity()}):</a>`;
  }
}

// Save: check the number (1 to 999), then update the cart and the page
function saveNewQuantity(productId) {
  const input = document.querySelector(`.js-quantity-input-${productId}`);
  const newQuantity = Number(input.value);

  if (!Number.isInteger(newQuantity) || newQuantity <= 0 || newQuantity >= 1000) {
    alert('Quantity must be a whole number higher than 0 and lower than 1000');
    return;
  }

  updateQuantity(productId, newQuantity);

  document.querySelector(`.js-quantity-label-${productId}`).innerHTML = newQuantity;

  const container = document.querySelector(`.js-cart-item-container-${productId}`);
  container.classList.remove('is-editing-quantity');

  updateCartQuantity();
  updatePaymentItems();
  renderPaymentSummary();
}


export function renderOrderSummary() {
  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;

    const matcingProduct = getProduct(productId);

    if (!matcingProduct) return; // skip items that no longer exist

    const deliverOptionId = cartItem.deliverOptionId;

    const deliverOption = getDeliverOption(deliverOptionId);

    const today = dayjs();
    const deliverDay = today.add(deliverOption.deliverDays, 'days');
    const dateString = deliverDay.format('dddd, MMMM D');

    cartSummaryHTML += `<div class="cart-item-container
    js-cart-item-container-${productId}">
    <div class="delivery-date">
      Delivery date: ${dateString}
    </div>

    <div class="cart-item-details-grid">
      <img class="product-image"
        src="${matcingProduct.image}">

      <div class="cart-item-details">
        <div class="product-name">
         ${matcingProduct.name} 
        </div>
        <div class="product-price">
          $${formatCurrency(matcingProduct.priceCents)}
        </div>
        <div class="product-quantity">
          <span>
            Quantity: <span class="quantity-label js-quantity-label-${matcingProduct.id}">${cartItem.quantity}</span>
          </span>
          <span class="update-quantity-link link-primary js-update-quantity-link"
          data-product-id="${matcingProduct.id}">
            Update
          </span>
          <input class="quantity-input js-quantity-input-${matcingProduct.id}"
          type="number" min="1" max="999" value="${cartItem.quantity}">
          <span class="save-quantity-link link-primary js-save-quantity-link"
          data-product-id="${matcingProduct.id}">
            Save
          </span>
          <span class="delete-quantity-link link-primary js-delete-quantity-link" 
          data-product-id="${matcingProduct.id}">
            Delete
          </span>
        </div>
      </div>

      <div class="delivery-options">
        <div class="delivery-options-title">
          Choose a delivery option:
        </div>
        ${deliverOptionHTML(matcingProduct, cartItem)}
           
      </div>
    </div>
  </div>`;
  });

  document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

  updateCartQuantity(); // correct count every time the page is drawn
  updatePaymentItems();

  // Delete
  document.querySelectorAll('.js-delete-quantity-link').forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      removefromcart(productId);

      const container = document.querySelector(`.js-cart-item-container-${productId}`);
      container.remove();

      updateCartQuantity();
      updatePaymentItems();
      renderPaymentSummary();
    });
  });

  // Update: click "Update" to show the input and Save
  document.querySelectorAll('.js-update-quantity-link').forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;

      const container = document.querySelector(`.js-cart-item-container-${productId}`);
      container.classList.add('is-editing-quantity');

      document.querySelector(`.js-quantity-input-${productId}`).focus();
    });
  });

  document.querySelectorAll('.js-save-quantity-link').forEach((link) => {
    link.addEventListener('click', () => {
      saveNewQuantity(link.dataset.productId);
    });
  });

  // Pressing Enter inside the input also saves
  cart.forEach((cartItem) => {
    const input = document.querySelector(`.js-quantity-input-${cartItem.productId}`);
    if (input) {
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          saveNewQuantity(cartItem.productId);
        }
      });
    }
  });

  // Choose a delivery option: save it, then draw the page again
  // (renderOrderSummary already updates the payment summary at its end)
  document.querySelectorAll('.js-delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      const { productId, deliverOptionId } = element.dataset;
      updataDeliveryOption(productId, deliverOptionId);
      renderOrderSummary();
    });
  });

  // Last, so an error in the payment code can't stop the buttons above
  renderPaymentSummary();
}