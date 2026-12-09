let arr = [10,20,30,40]; //0-3 l= 4
console.log(arr[-1]); //undefined
console.log(arr.length); //4
arr[-1] = 100;


console.log(arr[-1]); //100

console.log(arr.length); //4
console.log(arr); //[ 10, 20, 30, 40, '-1': 100 ]

// -1 behaves like a property
console.log(Object.getOwnPropertyNames(arr)); //[ '0', '1', '2', '3', 'length', '-1' ]

//indices + properties =>

//lowest index = 0
// highest index = 3
//values = 4
//length = 4
//properties  : 2 - > -1, length

arr ['age'] = 40;
console.log(Object.getOwnPropertyNames(arr)); //[ '0', '1', '2', '3', 'length', '-1','age' ]

console.log(arr['age']);