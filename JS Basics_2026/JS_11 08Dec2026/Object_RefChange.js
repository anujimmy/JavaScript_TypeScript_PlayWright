let u1 = {      name : 'Nivin Pauly',
                  age : 40,
                  salary : 4500.00,  
            };
let u2 = {      name : 'Mamitha Baiju',
                  age : 42,
                  salary : 1560.00,  
            };
let u3 = {      name : 'Gireesh AD',
                  age : 35,
                  salary : 10000.00,  
            };
// 3 objects are created with reference u1,u2 & u3

console.log(u1.name, u1.age,u1.salary);
console.log(u2.name, u2.age,u2.salary);
console.log(u3.name, u3.age,u3.salary);

console.log('_______u1 = u2 _____________');
u1 = u2; // u1 points to u2

console.log(u1.name, u1.age,u1.salary);
console.log(u2.name, u2.age,u2.salary);
console.log(u3.name, u3.age,u3.salary);

console.log('_______u2 = u3 _____________');
u2 = u3; // u2 points to u3

console.log(u1.name, u1.age,u1.salary);
console.log(u2.name, u2.age,u2.salary);
console.log(u3.name, u3.age,u3.salary);

console.log('_______u3 = u1_____________');
u3 = u1; // u2 points to u3

console.log(u1.name, u1.age,u1.salary);
console.log(u2.name, u2.age,u2.salary);
console.log(u3.name, u3.age,u3.salary);
