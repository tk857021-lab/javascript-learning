import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";
import { getDeliverOption } from "../../data/deliverOption.js";
import { formatCurrency } from "../utils/money.js";

export function renderPaymentSummary(){
  let productPriceCents=0;
  let shippingPriceCents=0;
  let totalPriceBeforeTax=0;
  let totalPriceAfterTax=0;


  cart.forEach((cartItem) => {
     const product = getProduct(cartItem.productId);
    productPriceCents += product.priceCents * cartItem.quantity;

    const deliveryOption= getDeliverOption(cartItem.deliverOptionId);
    shippingPriceCents += deliveryOption.priceCent;

     totalPriceBeforeTax =shippingPriceCents+productPriceCents;
     const percentOfTax=totalPriceBeforeTax / 10

     totalPriceAfterTax = totalPriceBeforeTax + percentOfTax;
  });

  console.log(formatCurrency(shippingPriceCents));
  console.log(formatCurrency(productPriceCents));
  console.log(formatCurrency(totalPriceBeforeTax));
  console.log(formatCurrency(totalPriceAfterTax));
}