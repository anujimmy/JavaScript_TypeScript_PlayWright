// // funtion hoisting
// console.log(X); // reference error
// let X = 10; 

// console.log(Y); // undefined
// var Y = 10; 

//hoisting in functions 

//its allowed for normal functions
create();

function create(){
      console.log('create the element');
}

console.log('------------------');

// hoisting for named functions is not allowed
// click();//ReferenceError: Cannot access 'click' before initialization

let click = function click_On_The_Element_Using_XPATH_and_CSS_Selector(){
      console.log('click on the element');
}
click();