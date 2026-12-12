import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
 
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

    

    return deliverOption || deliverOptions[0]
  }



function isWeekend(date) {
  const dayOfWeek = date.format('dddd');
  return dayOfWeek === 'Saturday' || dayOfWeek === 'Sunday';
}

export function calculateDeliveryDate(deliverOption) {
  let deliveryDate = dayjs();
  let remainingDays = deliverOption.deliverDays;

  while (remainingDays > 0) {
    deliveryDate = deliveryDate.add(1, 'day');

    if (!isWeekend(deliveryDate)) {
      remainingDays--;
    }
  }

  return deliveryDate.format('dddd, MMMM D');
}