//Functions are generic piece of code  - logic, calculation, statement, business logic
//methods are functions inside a class

/*
1. Simple fumction
no return no input
function name : test()
input params : 0 output params : 0
return type : void
*/

function test(){
      console.log('test function');
}

//call the function 
test();

test();
console.log('-----');

function printTrainername(){
      console.log("naveen automation labs");
}

/*
2. no input but some return
name : getData
params : 0
return type : String
*/
function getData(){
      console.log('getting some user data');
      return 'Naveen';
}
//call teh function 
// console.log(getData()); 
let data = getData()
console.log(data);

//name: checkElementExist()
//param : 0
//return : boolean

function checkElementExist(){
      console.log('checking the element on the page');
      return true;
}

let flag = checkElementExist();
console.log(flag);
if (flag) {
      console.log("PASS");
}else{
      console.log("FAIL");
}

/* 3. some input and some return
name : search
input param : input searchterm as product name
return type : void
*/
/**
 * name : search
 * @param {String} productName 
 */
function search(productName){ // productName is parameter
      console.log('performing search operation for :',productName);
      console.log('found 100 results for :',productName);
}

//call by value
search('macbook');//calling the function by argument/value
search(100);//
search(true);
search(100n);

//this is the flexiblity of JS which can cause problem in the logic
//this issue gets resolved by typescript

/*
4. some input and some return
name : add
param : 2
*/
/**
 * 
 * @param {number} X 
 * @param {number} Y 
 * @returns number
 */
function add(X,Y){
      console.log('adding 2 values Value 1:',X,'and Value 2:',Y);
      let sum = X + Y;
      return (sum);
}

console.log(add(6,7));
let Sum = add(10,87);
console.log(Sum);

let s1 = add(100,199);
console.log(s1);

/**
 * 
 * @param {number} foodbill 
 * @param {number} tax 
 * @param {number} discount 
 * @returns number
 */
function calculatebilling(foodbill, tax, discount){
      let finalbill = foodbill + tax - discount;
      return finalbill;
}

let bill = calculatebilling(100, 20,100);
console.log(bill);

//AC:
//cross browser logic:
//WAF: launch a browser
//param : 1Param : chrome, ff, edge, safari
//return : boolean
//wrong browser: print->> pls pass the right browser 
function launchBrowser(strBrowsername){
      console.log('lauching the browser name :', strBrowsername);

      switch (strBrowsername.trim().toLowerCase()){
            case 'chrome':
                  console.log('launch chrome');
                  return true;
                  break;
            case 'firefox':
                 console.log('launch firefox'); 
                 return true;
            case 'edge':
                  console.log('launch edge');
                  return true;
            case 'safari':
                  console.log('launch safari');
                  return true;
            default:
                  console.log('invalid browser : Please pass the right browser...', strBrowsername, "is not supported !!!");
                  return false;
      }

}

let isBrowserLaunched = launchBrowser('safari');
let strURL = 'www.google.com';
console.log(isBrowserLaunched);
if(isBrowserLaunched){
      enterURL(strURL);
}else{
      console.log('no need to enter the URL');
}

function enterURL(strURL){
      console.log('entering the URL...', strURL);
}