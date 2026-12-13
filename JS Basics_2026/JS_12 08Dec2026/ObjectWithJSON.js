let user = {
                  name : 'Sushin',
                  age : 40,
                  salary : 100000,
                  isActive : true,
                  job : 'Musician'
                 };

//JSON - javascript object notation

console.log(typeof user);

//To convert JS object to JSON - Serialization or Marshelling


let userJSON = JSON.stringify(user);
console.log(userJSON);
console.log(typeof userJSON);

//JSON string to JS Object - De-serialization / Unmarshelling
//API response  -> JSON String --> JS Object -- JS operations/methods/loops

let userObj = JSON.parse(userJSON);
console.log(userObj);
console.log(typeof userObj);

console.log(user.name === userObj.name);

