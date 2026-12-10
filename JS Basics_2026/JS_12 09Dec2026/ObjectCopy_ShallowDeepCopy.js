// Object copy : cloning

let user = {
                  name : 'Jithu Madhavan',
                  age : 40,
                  salary : 100000,
                  isActive : true
                 };
console.log('name' in user); // true
console.log(user.hasOwnProperty('age')); //true

//create a copy of the object:
/**
 * 1. shallow copy : using the spread operator
 */

let myUSER = {...user}; 
console.log(user);
console.log(myUSER);

console.log('------------------');
myUSER.salary = 4568.90;

console.log(user);
console.log(myUSER);

let myCustomer1 = {
      name : 'Mohanlal Vishwanathan',
      OtherName : 'lalettan',
      age : 66,
      phone : 9876541452,
      salary : 485125,

      address :{
            flatNo: 23,
            houseName : 'aashirvaad',
            addressLine1 : '123 Street',
            city: 'Chennai',
            ZIP: 685745,
            info:{
                  requirement1 : 'digital transformation of thecompleteactor.com'           
            }
      }
}

let myCustomerCopy = {...myCustomer1};
// console.log(myCustomer1);
// console.log(myCustomerCopy);

myCustomerCopy.OtherName = "Mammooka";

console.log(myCustomer1.OtherName);//Mammooka
console.log(myCustomerCopy.OtherName);//Mammooka


myCustomer1.address.city = "Zuerich";

console.log(myCustomer1.address.city);
console.log(myCustomerCopy.address.city);

// both objects gets updated for nested objects
// so we need to use deep copy

let myPerson = {
      name : 'Mohanlal Vishwanathan',
      OtherName : 'lalettan',
      age : 66,
      phone : 9876541452,
      salary : 485125,

      address :{
            flatNo: 23,
            houseName : 'aashirvaad',
            addressLine1 : '123 Street',
            city: 'Chennai',
            ZIP: 685745,
      }
}

let myPerson1 = structuredClone(myPerson);
console.log(myPerson);
console.log(myPerson1);

myPerson1.address.ZIP = 512105;
console.log(myPerson.address.ZIP);
console.log(myPerson1.address.ZIP);
