import {cart,addToCart} from "../data/cart.js";

import {products} from "../data/products.js";

import { formatCurrency } from "./utils/money.js";

let productHTML = "";

products.forEach((product) => {
  productHTML += `
 <div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name} 
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count} 
            </div>
          </div>

          <div class="product-price">
            $${formatCurrency(product.priceCents)}   
          </div>

          <div class="product-quantity-container">
            <select class="js-product-quantity-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart-button" 
          data-product-id="${product.id}"
          data-product-name="${product.name}"
          onclick="showAddedMessage()">
            Add to Cart
          </button>
        </div>`;
});
console.log(productHTML);

document.querySelector(".js-products-grid").innerHTML = productHTML;



function updateCart(productId){
let cartQuantity = 0;

    cart.forEach((item) => {
      cartQuantity += item.quantity;
    });
    
    
    document.querySelector(".js-cart-quantity").innerHTML = cartQuantity;
   
    showAddedMessage(productId); 
    console.log(cart);
    console.log(cartQuantity);
}


document.querySelectorAll(".js-add-to-cart-button").forEach((button) => {
  button.addEventListener("click", () => {
    const productId = button.dataset.productId;
    const productName = button.dataset.productName;

    // read the selected quantity from this product's dropdown
    const select = document.querySelector(`.js-product-quantity-${productId}`);
    const quantity = Number(select.value);

    addToCart(productId,productName,quantity);
    
    updateCart(productId);
    
  });
});

const addedMessageTimeouts = {};

function showAddedMessage(productId) {
  const addedMessage = document.querySelector(`.js-added-to-cart-${productId}`);
  addedMessage.style.opacity = '1';

  // Cancel this product's previous timer if it is still running
  const previousTimeoutId = addedMessageTimeouts[productId];
  if (previousTimeoutId) {
    clearTimeout(previousTimeoutId);
  }

  // Start a new 2-second timer for this product
  const timeoutId = setTimeout(() => {
    addedMessage.style.opacity = '0';
  }, 2000);

  addedMessageTimeouts[productId] = timeoutId;
}
