//call by value

function testEvenOrOdd(num){
      if(num%2 == 0){
            console.log(num, " is Even !!");
      }else{
            console.log(num, " is ODD !!");
      }

}

testEvenOrOdd(567);
testEvenOrOdd();

//call by Ref : by passing the object reference

let user = {
      name: 'Harry Potter',
      school : 'Hogwarts',
      age : 10,
      job : 'auror',
      salary : 3458
}

let powerUser = {
      name : 'Albus Dumbledore',
      age : 70,
      job : 'headmaster - Hogwarts',
      hobby : 'hunting horcrux'
}

function getUserData(userObj){
      console.log(userObj.name, userObj.age);
      userObj.city = 'hogwarts';
}

getUserData(user);
getUserData(powerUser); // calling func by passign the reference  var name.
console.log(powerUser);

getUserData({});

//calling the function by passing the whole object
getUserData({
      title : 'Login Page',
      URL : 'https://www.google.com'
})

// We can pass an empty object({}), complete object, or object reference name.