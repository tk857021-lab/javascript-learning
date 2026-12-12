export const deliverOptions=[{
  id: '1',
  deliverDays: 7,
  priceCent: 0
},
{
  id: '2',
  deliverDays: 2,
  priceCent: 499
},
{
  id: '3',
  deliverDays: 1,
  priceCent: 999
}]


export function getDeliverOption(deliverOptionId){
  let deliverOption;

    deliverOptions.forEach((option) => {
      if (option.id === deliverOptionId) {
        deliverOption = option;
      }
    });

    return deliverOption || deliverOptions[0];
}