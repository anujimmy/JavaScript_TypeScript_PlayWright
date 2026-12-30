//callback in JS

// callback --> call this function later
// calling a function by passing a function parameter
// passing a function as a parameter to another function

// normal function:
// param : 1 param : function name
// name : testing
console.log("==========================");
function testing(callback_param) {
    console.log("hello, I  am doing something ...");
    callback_param();
}

function print(){
    console.log("hello world!!! - normal function");
}

// 1. calling testing function by passing function name
testing(print);
console.log("==========================");

// 2. calling testing function by passing anonymous function
testing(function(){
    console.log("hey !! I am passing an anonymous function to testing()");
    console.log("hello world!!! - anonymous");
});

console.log("==========================");

// 3. calling the testing function by passing the anonymous function expression name

let rest = function(){
    console.log("Hey I am calling the testing function by function expression");
    console.log("I am anonymous fn");
    console.log("I love playwright");
}

testing(rest);

console.log("==========================");

// 4. Calling the testing function by passing anonymous arrow function

testing(() => {
    console.log("Hey I am calling the testing function by anonymous arrow function");
    console.log("I am anonymous arrow function fn");
    console.log("Hey I love selenium !!!");
})

console.log("==========================");

// 5. Calling the testing function by passing anonymous arrow function expression

let coding  = () => {
    console.log("Hey I am calling the testing function by anonymous arrow function EXPRESSION");
    console.log("I am anonymous arrow function fn");
    console.log("Hey I love selenium  and playwright!!!");
}

testing(coding);

console.log("==========================");

let click = () => {
    console.log("click on the element !!!");
}

testing(click);