function Cart(localStorageKey){
const cart = {
  cartItem: undefined,
  
 loadFormStorage(){
 this.cartItem = JSON.parse(localStorage.getItem(localStorageKey));

if (!this.cartItem) {
  this.cartItem = [
    {
      productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
      quantity: 2,
      deliverOptionId:'1'
    },
    {
      productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
      quantity: 1,
      deliverOptionId: '2'
    }
  ];
}
},

saveToStorage() {
  localStorage.setItem(localStorageKey, JSON.stringify(this.cartItem));
},


addToCart(productId, quantity) {
  let matchingItem;

  this.cartItem.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  if (matchingItem) {
    matchingItem.quantity += quantity;
  } else {
    this.cartItem.push({ productId, quantity, deliverOptionId: '1' });
  }

  this.saveToStorage();
},


 removefromcart(productId) {
  const newCart = [];

  this.cartItem.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    }
  });

  this.cartItem = newCart;

  this.saveToStorage();
},


 calculateCartQuantity() {
  let cartQuantity = 0;

  this.cartItem.forEach((cartItem) => {
    cartQuantity += Number(cartItem.quantity) || 0;
  });

  return cartQuantity;
},

updateQuantity(productId, newQuantity) {
  this.cartItem.forEach((cartItem) => {
    if (cartItem.productId === productId) {
      cartItem.quantity = newQuantity;
    }
  });

  this.saveToStorage();
},


updataDeliveryOption(productId, deliverOptionId){

let matchingItem;

  this.cartItem.forEach((cartItem) => {
    if (productId === cartItem.productId) {
      matchingItem = cartItem;
    }
  });

  matchingItem.deliverOptionId=deliverOptionId;

  this.saveToStorage();

}




} 

return cart;
};

const cart=Cart('cart-oop');
const busnissCart=Cart('cart-businuss');





cart.loadFormStorage();
busnissCart.loadFormStorage();
console.log(cart);
console.log(busnissCart);