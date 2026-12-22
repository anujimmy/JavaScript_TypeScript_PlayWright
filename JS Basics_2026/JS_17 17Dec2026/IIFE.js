// IIFE  - aanonymous function feature
// Immediately Invoked Function Expression
// no name and no expression name

// IIFE will be called by itself

/* 
***the body is below
(function() {
      console.log("hello world !");
})
***how to call ?

      add (); to the end of body of the IIFE

      (function() {
            console.log("hello world !");
      })();
***Major disadvantage is No reusability.
*/

(function() {
      console.log("this is an IIFE !!!");
      console.log("hello world !");
})();

(function(){
      console.log("hi");
})();

(function(){
      console.log("Be Brave !!- no call to this function");
})();
 

// last IIFE is not called as (); is missing at the end of function body
/*
Arrow IIFE function syntax:
(()=>{
      })
*/
(() => {
      console.log("this is an arrow function !! ");
      console.log("this is an IIFE !!");
})(); 



(function(userID){
      console.log("this is IIFE with a parameter !!!");
      console.log("logged in as - ",userID.trim().toUpperCase());
})("harry_potter");

((marks)=>{
      console.log("this is an Arrow IIFE !!!!");
      console.log(marks);
      if(marks < 30){
            marks = marks + 10;
      }
      console.log(marks);
      return marks;
})(24);

(function(name,age){
      console.log(name,age);
      let p = 10;
      console.log(p + 100);
})("Tom",100);

let sum = (function (a,b) {
      console.log("can IIFE return a value ? - YES IT CAN RETURN");
    return a + b;  
})(100,250);
console.log("sum is ",sum);


let iSchoolName = ((schoolName) =>{
      return schoolName.trim().toUpperCase();
})("Naveen Automation Labs");
console.log(iSchoolName);
// iSchoolName is not expression name but a variable to store the return value

let flag = ((browserName) =>{
      switch (browserName.trim().toUpperCase()) {
            case "CHROME":
                  console.log("launch chrome");
                  return true;
            case "FIREFOX":
                  console.log("launch firefox");
                  return true;
            default:
                  console.log("invalid browser !!!");
                  return false;
      }
})("firefox");

if (flag) {
      console.log("enter the URL");
} else {
      console.log("Browser launch failed !!!");
}



let person ={
      name : "Leon",
      age : 45,
      status : "single",
      salary: 85.52,
      active : true
};
(function({name,active}){
      console.log(name);
      console.log(active);
})(person);  

