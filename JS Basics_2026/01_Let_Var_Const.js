
//VAR
var a = 20;
var a = "javascript";
console.log(a);

var btnLogin = "login";
var btnLogin = "sign in";
var btnLogin = "continue";
console.log(btnLogin);
console.log('---------------');

//LET
let b = 123;
// let b = 456; //Syntax error - Identifier b has already been declared
b = 456;
console.log(b);
let username  = 'headmaster';
// var username = 'harrypotter';
console.log(username);  //Syntax error - Identifier username has already been declared
console.log('---------------');

//CONST
const PI = 3.14; // fix value - cannot be changed - ressignment and redeclaration is not possible
console.log(PI);
// const pi = 3.14; //Syntax error - Identifier username has already been declare
// console.log(pi);
const BASE_URL = "https://www.udemy.com";
const BASE_URL_API = "https://www.udemy.com/api-2.0";
// HOISTING - to access the variable before declaring it
console.log(flag);
flag = true;
console.log(flag);
var flag = false;
// console.log(m1); //ReferenceError : cannot access m1 before initialization
let m1 = "AMEN";
//console.log(URL); //ReferenceError: Cannot access 'URL' before initialization
const URL = "www.google.com";
console.log('---------------');
//CALCULATE CIRCUMFERENCE AND AREA OF A CIRCLE WITH RADIUS AS VARIABLE
let radius = 100;
let circumference = 2 * PI * radius;
let area = PI * radius * radius;
console.log('circumference calculated as 2*PI*r = ' + circumference);
console.log('area calculated as PI*r*r = ' + area);

console.log('---------------');
let b1,b2,b3 = 100;
console.log(b1); //undefined
console.log(b2); //undefined
console.log(b3); //100
console.log('---------------');




let a1 = 100,a2, a3 = 4000;
console.log(a1); //100
console.log(a2); //undefined
console.log(a3); //4000



/* 
Do not use var in real projects - RARELY USED IN MODERN PROJECTS
Re-declaration : var(yes), let & const (no)
Re-assignment  : var(yes), let(yes) & const(no)
Hoisting       : var(allowed - undefined), let & const - ReferenceError - cannot access before initialization
BEST PRACTICES:
      1. use camel case in variable names.
      2. use UPPERCASE for const identifiers.

USETYPES FOR CONST:
      1. TIMEOUT
      2. LOGO, BASE_URL
      3. FOOTERS
 */