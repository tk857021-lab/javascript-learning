import { cart, removefromcart, calculateCartQuantity, updateQuantity } from "../data/cart.js";
import { products } from "../data/products.js";
import { formatCurrency } from "./utils/money.js";
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs  from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';


let cartSummaryHTML = '';

cart.forEach((cartItem) => {
  const productId = cartItem.productId;

  let matcingProduct;

  products.forEach((product) => {
    if (product.id === productId) {
      matcingProduct = product;
    }
  });

  if (!matcingProduct) return; // skip items that no longer exist

  
   cartSummaryHTML += `<div class="cart-item-container
    js-cart-item-container-${productId}">
    <div class="delivery-date">
      Delivery date: Tuesday, June 21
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
        <div class="delivery-option">
          <input type="radio" checked
            class="delivery-option-input"
            name="delivery-option-${matcingProduct.id}">
          <div>
            <div class="delivery-option-date">
              Tuesday, June 21
            </div>
            <div class="delivery-option-price">
              FREE Shipping
            </div>
          </div>
        </div>
        <div class="delivery-option">
          <input type="radio"
            class="delivery-option-input"
            name="delivery-option-${matcingProduct.id}">
          <div>
            <div class="delivery-option-date">
              Wednesday, June 15
            </div>
            <div class="delivery-option-price">
              $4.99 - Shipping
            </div>
          </div>
        </div>
        <div class="delivery-option">
          <input type="radio"
            class="delivery-option-input"
            name="delivery-option-${matcingProduct.id}">
          <div>
            <div class="delivery-option-date">
              Monday, June 13
            </div>
            <div class="delivery-option-price">
              $9.99 - Shipping
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;

  console.log(cartSummaryHTML);
});

document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

function updateCheckoutQuantity() {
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

updateCheckoutQuantity(); // correct count on page load
updatePaymentItems(); // on load

document.querySelectorAll('.js-delete-quantity-link').forEach((link) => {
  link.addEventListener('click', () => {
    const productId = link.dataset.productId;
    removefromcart(productId);

    const container = document.querySelector(`.js-cart-item-container-${productId}`);
    container.remove();

    updateCheckoutQuantity(); 
    updatePaymentItems();
    // count goes down after delete
  });
})



// Update: click "Update" to show the input and Save
document.querySelectorAll('.js-update-quantity-link').forEach((link) => {
  link.addEventListener('click', () => {
    const productId = link.dataset.productId;
 
    const container = document.querySelector(`.js-cart-item-container-${productId}`);
    container.classList.add('is-editing-quantity');
 
    document.querySelector(`.js-quantity-input-${productId}`).focus();
  });
});
 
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
 
  updateCheckoutQuantity();
  updatePaymentItems();
}
 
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

hello();

const today = dayjs();
const deliverDay= today.add(7,'days');
console.log(deliverDay.format('dddd, MMMM D'))