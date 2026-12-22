//arrow function. : anonymous function : no name
//modern way of creating the anonymous function

//() =>
// has no function keyword
//function ---------> ()=>
// use cases : will be called in callbacks

let expression_name = () =>
{
      console.log('write your code here');
}

let print = function ()
{
      console.log('hello anu - welcome!!!!');
}

let hi = () =>
{
      let a = 10;
      console.log('hello anu - congrats !!!!', a);
}

hi();

//arrow function with 1 param
//name : no name
let pop = (username) => console.log(username);

pop('new learning !!! - Thanks to Naveeen Automation')

let pop1 = (A) =>
{
      console.log(A);
}
pop1(10);

let calc = (number) =>
{
      let bill = number + 10;
      console.log(bill);
}

calc(100);


let lower = (str) => console.log(str.toLowerCase().trim());

lower('ASDEFASDFFSD');

let add2Numbers = (a, b) =>
{
      console.log("adding 2 numbers", a, b);
      let sum = a + b;
      return sum;
}

let add = add2Numbers(78, 10);
console.log(add);


// // no need to write a return keyword if we have only one line of statement( no curly braces)
// and want to return something from the function
let doubleTheNumber = (num) => num * 2;
let d = doubleTheNumber(34);
console.log(d);

let multiplication = (num1, num2) => num1 * num2;

let pdt = multiplication(12, 2);
console.log(pdt);


let authorname = () => "J R R Tolkien";
console.log(authorname());
let bookname = () =>
{
      let ABC = 12; // with commonjs we can use without let also.
      return "The Lord Of the Rings, The Hobbit";
}

console.log(bookname());

console.log(typeof bookname);

// element ---> isVisible ---> isEditable --- click

let clickElement = (element) =>
{
      console.log("check if the Element :", element, "is visible");
      console.log("check if the Element :", element, "is editable");
      console.log("click on the ", element);
      return true;
}

let flag = clickElement("loginButton");
console.log(flag);

let initDriver = (browserName) =>
{
      switch (browserName.trim().toLowerCase())
      {
            case "edge":
                  console.log("launch chrome");
                  return true;
            case "firefox":
                  console.log("launch firefox");
                  return true;
            case "safari":
                  console.log("launch safari");
                  return true;
            default:
                  console.log("invalid browser - ", browserName);
                  return false;
      }
}

if (initDriver("chrome"))
{
      console.log("enter the URL");
} else
{
      console.log("invalid browser");
}

// sum, sub, mul, div

let sum = (a, b) => a + b;
let sub = (a, b) => a - b;
let mul = (a, b) => a * b;
let div = (a, b) => a / b;

console.log(sum(45, 55));

let pdt1 = mul(10, 5);
console.log(pdt1);


let convertToLower = (str) => str.toLowerCase();
console.log(convertToLower("khaKHA= 17367"));

let newAuthor = convertToLower(authorname());
console.log(newAuthor);


// if there is only 1 parameter we dont need parentheses let finalMarks = (marks) can be written as let finalMarks = marks
let finalMarks = marks => marks + 10;
let examFinal = finalMarks(25);
console.log(examFinal);

let user = {
      name: "Peter",
      age: 39,
      salary: 23.66,
      isActive: true
}
/* let getData = (userObj) => {
      console.log(userObj.name);
} */
let getData = userObj => console.log(userObj.name);
getData(user); // calling by using object as reference

let getInfo = ({ name, age }) =>
{// object destructuring
      console.log(name, age);
}

getInfo(user);

let getInfo1 = ({ name, age }, { name: personName }) =>
{
      console.log(name, age, personName);
}
// destructuring with 2 objects , since name is duplicate we are renaming it as personname
getInfo1(user, {
      name: "john",
      age: 60
})


