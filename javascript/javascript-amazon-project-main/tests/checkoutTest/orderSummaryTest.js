import { renderOrderSummary } from "../../scripts/checkout/orderSummary.js";
import { cart, loadFormStorage } from "../../data/cart.js";

describe("test suite: renderOrderSummary", () => {
  const productId1 = "e43638ce-6aa0-4b85-b27f-e1d07eb678c6";
  const productId2 = "15b6fc6f-327a-4ec4-896f-486349e85a3d";

  beforeEach(() => {
    spyOn(localStorage, "setItem");

    document.querySelector(".js-test-container").innerHTML = `
    <div class="js-payment-items"></div>
    <div class="js-order-summary"></div>
    <div class="js-payment-summary"></div>
    `;

    spyOn(localStorage, "getItem").and.callFake(() => {
      return JSON.stringify([
        {
          productId: productId1,
          quantity: 2,
          deliverOptionId: "1",
        },
        {
          productId: productId2,
          quantity: 1,
          deliverOptionId: "2",
        },
      ]);
    });

    loadFormStorage();

    renderOrderSummary();
  });

  afterEach(() => {
    document.querySelector(".js-test-container").innerHTML = "";
  });

  it("displays the cart", () => {
    expect(document.querySelectorAll(".cart-item-container").length).toEqual(2);

    expect(
      document.querySelector(`.js-product-quantity-${productId1}`).innerText,
    ).toContain("Quantity: 2");

    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText,
    ).toContain("Quantity: 1");
  });

  it("displays the product name and price", () => {
    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`).innerText,
    ).toContain("Black and Gray Athletic Cotton Socks - 6 Pairs");

    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`).innerText,
    ).toContain("$10.90");

    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`).innerText,
    ).toContain("Intermediate Size Basketball");

    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`).innerText,
    ).toContain("$20.95");
  });

  it("displays the number of items in the header", () => {
    expect(document.querySelector(".js-payment-items").innerText).toContain(
      "3 items",
    );
  });

  it("removes a product", () => {
    document
      .querySelector(
        `.js-delete-quantity-link[data-product-id="${productId1}"]`,
      )
      .click();

    expect(document.querySelectorAll(".cart-item-container").length).toEqual(1);

    expect(
      document.querySelector(`.js-cart-item-container-${productId1}`),
    ).toEqual(null);

    expect(
      document.querySelector(`.js-cart-item-container-${productId2}`),
    ).not.toEqual(null);

    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(productId2);

    expect(document.querySelector(".js-payment-items").innerText).toContain(
      "1 items",
    );
  });

  it("updates the quantity of a product", () => {
    document
      .querySelector(
        `.js-update-quantity-link[data-product-id="${productId1}"]`,
      )
      .click();

    document.querySelector(`.js-quantity-input-${productId1}`).value = "5";

    document
      .querySelector(`.js-save-quantity-link[data-product-id="${productId1}"]`)
      .click();

    expect(
      document.querySelector(`.js-quantity-label-${productId1}`).innerText,
    ).toEqual("5");

    expect(cart[0].quantity).toEqual(5);
    expect(localStorage.setItem).toHaveBeenCalled();

    expect(document.querySelector(".js-payment-items").innerText).toContain(
      "6 items",
    );
  });

  it("does not accept a quantity of 0 or 1000", () => {
    spyOn(window, "alert");

    document.querySelector(`.js-quantity-input-${productId1}`).value = "0";
    document
      .querySelector(`.js-save-quantity-link[data-product-id="${productId1}"]`)
      .click();

    document.querySelector(`.js-quantity-input-${productId1}`).value = "1000";
    document
      .querySelector(`.js-save-quantity-link[data-product-id="${productId1}"]`)
      .click();

    expect(window.alert).toHaveBeenCalledTimes(2);
    expect(cart[0].quantity).toEqual(2);
  });

  it("updates the delivery option", () => {
    document
      .querySelector(
        `.js-delivery-option[data-product-id="${productId1}"][data-deliver-option-id="3"]`,
      )
      .click();

    expect(cart[0].deliverOptionId).toEqual("3");

    expect(
      document.querySelector(
        `.js-cart-item-container-${productId1} .js-delivery-option[data-deliver-option-id="3"] input`,
      ).checked,
    ).toEqual(true);
  });
});
