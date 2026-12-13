//Named function Expression
//getData -> expression name
//gettingUserDetailsFromDashboardPage -> original name
let getData = function gettingUserDetailsFromDashboardPage(username){
      console.log('getting user details for : ',username);
      return 100;
}

//calling this function by using expression name:
getData('Harry Potter');
//gettingUserDetailsFromDashboardPage('naomi');//ReferenceError: gettingUserDetailsFromDashboardPage is not defined

let click = function click_On_The_Element_Using_XPATH_and_CSS_Selector(){
      console.log('click on the element');
}
// let click = function click_On_The_Element_Using_XPATH_and_CSS_Selector(){
//       console.log('click on the element');
// } -- > not allowed for namedexpression function
click();


//click_On_The_Element_Using_XPATH_and_CSS_Selector() // reference error