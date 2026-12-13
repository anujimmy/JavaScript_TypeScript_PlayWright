let user1 = {
                  name : 'Sushin',
                  age : 40,
                  salary : 100000,
                  isActive : true
                 };
let user2 = {
                  name : 'Sushin',
                  age : 40,
                  salary : 100000,
                  isActive : true
                 };
// 2 objects are created in heap memory

console.log(user1 == user2); // false due to different memory address
console.log(user1 === user2); // false due to different memory address

// when we compare 2 objects(non-primitive), type is same and values are not same..along with values there will be some memory address in heap which will be different for every object.

console.log('------------------');
console.log(JSON.stringify(user1) === JSON.stringify(user2));
console.log(JSON.stringify(user1) == JSON.stringify(user2));


console.log('------------------');
let user3  = user1; // if we use assignment method, then its same and gives true when we == or ===
console.log(user1 === user3);
console.log(user1 == user3);
