// function overloading : function name is same but parameters are different

function login(){
      console.log('login to App');
}
function login(username){
      console.log('login to App using ',username);
}
function login(username,password){
      console.log('login to App using ',username,' and password : ', password);
}

login();
// SyntaxError: Identifier 'login' has already been declared
// in case of commonjs - only the latest function will be picked
// in heap memory : each login definition gets overwritten so the last login will be present in Heap.
// then the output will be login to App using undefined and password : undefined


function login(number){
      console.log(number);
      console.log('bye');
}

login(1000);