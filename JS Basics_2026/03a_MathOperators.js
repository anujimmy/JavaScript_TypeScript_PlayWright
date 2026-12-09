

console.log(1+1);
console.log(1-1);
console.log(1*1);
console.log(1/1);
console.log('---------------------');
console.log(10/3);
console.log(typeof(10/3)); //number

console.log(5.0/2);
console.log(5/2.0);
console.log(5.0/2.0);
console.log('---------------------');
console.log(0/1000);
console.log(0/3.14);
console.log('---------------------');

console.log(10/0); //Infinity
console.log(0.0/0.0); //NaN
console.log(10/0.0); //Infinity

console.log('---------------------');

console.log(typeof(NaN));
console.log(typeof(Infinity));

console.log('---------------------');
// console.log(90n/2);//TypeError: Cannot mix BigInt and other types, use explicit conversions
// console.log(90n/0n); //RangeError: Division by zero

console.log(90n/2n);

console.log('---------------------');
console.log(90%3);  //0 - remainder is 0 - divisible by 3
console.log(93%4);  //1 - remainder is 1

//even and odd is use case for modulus operator

console.log(typeof 0/0); //NaN
console.log(typeof (0/0));

/*
NOTES: 
      1. Any number divided by zero = Infinity but zero divided by zero = NaN -> Not a number.
      2. TypeOf NaN und Infinity is number.
      3. BigInt divided by 0n - RangeError - division by zero
      4. BigInt divided by 0 - TypeError - Cannot mix BigInt and other types, use explicit conversions


*/

