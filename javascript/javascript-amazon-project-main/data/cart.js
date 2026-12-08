export const cart=[];


export function addToCart(productId,productName,quantity){
        let matchingItem;
            cart.forEach((item) => {
              if (productId === item.productId && productName === item.productName) {
                matchingItem = item;
              }
            });

            if (matchingItem) {
              matchingItem.quantity += 1;
            } else {
              cart.push({
                productId,
                productName,
                quantity,
              });
            }

          }
