function login(){
      console.log('login to App');
      search();
}
function search(){
      console.log('search is completed');
      addToCart();
}
function addToCart(){
      console.log('add to cart');
      logout();
}
function logout(){
      console.log('logout');
      // login(); // circular chain gets created
      // stackoverflow eeror - stck size gets exceeded
}

login(); // LIFO - logout fn gets deallocated from stack first


//function calling itself - recursive funtion
function print(){
      console.log('print');
      print();
}
//  print(); // stackoverflow error 