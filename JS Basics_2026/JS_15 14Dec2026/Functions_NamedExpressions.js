let c1 = function login(){
      console.log('login to App');
}
let c2 = function login(username,password){
      console.log('login to App with UID ', username , ' and password : ',password);
}

c1 = c2;
c1();
c2();