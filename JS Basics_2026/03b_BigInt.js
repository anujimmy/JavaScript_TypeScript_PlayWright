console.log(Number.MAX_SAFE_INTEGER); //9007199254740991
console.log(Number.MIN_SAFE_INTEGER); //-9007199254740991
console.log('----------');

let num = 9007199254740996;
console.log(num); //9007199254740996 // i dont understand this as its printed correctly

let num1 = 9007199254740993;
console.log(num1); //9007199254740992

let bNum = num +1;
console.log(bNum); // this is wrong as expected - 9007199254740996

let bNum1 = 9007199254740996n;
console.log(bNum1+1n); //9007199254740997n - this is correct

