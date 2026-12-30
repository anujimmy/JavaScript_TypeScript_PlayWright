let addition = (a, b) => a + b;
let subtraction = (a, b) => a - b;
let multiplication = (a, b) => a * b;
let division = (a, b) => a / b;
let modulus = (a, b) => a % b;

let average  = (a,b) =>{
      return (a + b) / 2;
}

function calculator (operation, x, y){
      console.log("calculating something .....");
      console.log(operation.name + " is calculated with variables", x, " and ", y);
      return operation(x, y);
} 
      
      

let res = calculator(addition, 10, 140);
console.log("result is ", res);
res = calculator(subtraction, 10, 140);
console.log("result is ", res);
res = calculator(multiplication, 10, 140);
console.log("result is ", res);
res = calculator(division, 10, 140);
console.log("result is ", res);

console.log("_____________________");

function finding(callback1, callback2, num){
      console.log("doing something with JS and ",num);
      callback1(num);
      callback2(num);
};

let anonymousfn = function(num1){
      console.log("coding JS with ",num1);
};

let arrowfn = (num2) =>{
      console.log("running JS with ",num2);
};

finding(anonymousfn,arrowfn,100);

console.log("_____________________");

res = calculator(average,50,50);
console.log(res);
