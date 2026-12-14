// function with default param

function calculateBilling(bill, discount = 0.33){
      let shippingCost = 0
      console.log(bill - (discount * bill) + shippingCost);
}
calculateBilling(1000);
calculateBilling(1000,0.25,100);

//always mandatory parameters followed by default parameters

function calculatePrice(total,tax = 0.01, discount  = 0){
      let Price = (total  - (discount * total));
      let itax = Price * tax;
      Price = Price - itax;
      return Price;
}

console.log(calculatePrice(1000));

console.log(calculatePrice(100,0.3,0.1,1));


let a = calculatePrice();
console.log(a);//NaN

function PriceAfterDiscount( discount = 0,total){
      console.log(total - discount);
}

PriceAfterDiscount(1000);//NaN
PriceAfterDiscount(10,1000); //990

// This is the disadvantage when we use default param before mandatory parameter.
// N number of mandatory parameter and N number of default parameter
/**
 * 
 * @param {String} trainerName 
 */
function getTrainer(trainerName = "Naveen"){
      console.log(trainerName);
}
getTrainer('udemy');
getTrainer('youtube');
getTrainer();

function getBillAmount(drinksBill, foodbill, discount = 0, tax = 5){
      console.log((drinksBill+foodbill -discount) + tax);
}

getBillAmount(100,200);
getBillAmount(200,500,50,10);
getBillAmount(200,500,50);