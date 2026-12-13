let user = {      name : 'Sushin',
                  age : 40,
                  salary : 100000,
                  isActive : true,
                  job : 'Musician'
            };

//Object : Add, Update,Delete, Get

console.log(user.salary); // Get
user.salary = 2300.00 // Update
console.log(user.salary); // Get

console.log(user);
delete user.isActive; // delete the property
console.log(user);

//user = null ; // now user is eligible for Garbage collector

user.city = 'chennai'; // add property
user.email  = 'email@bhavanastudios.com';
console.log(user);
