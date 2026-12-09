let topic  = ` object : 
                  -> non - primitive 
                  -> no fixed memory 
                  -> heap memory 
                  -> always created with reference therefore akas Reference data type
                  
             object is a collection of related data : Key(string) - value(anything) pair
             Syntax :
             let obj1 =  {
                        name : 'Leon',
                        age   : 40,
                        };
                  // 2 properties : 2 keys  & 2 values

                  obj1 is the object reference name
            `;

                 let user = {
                  name : 'Sushin',
                  age : 40,
                  salary : 100000,
                  isActive : true,
                  job : 'Musician'
                 }
                 console.log(user);
                 console.log(user.name); //Sushin
                 console.log(user.job); //Musician
                  console.log(user.Country); //undefined
                 user.Country = 'Indian';
                 console.log(user.Country); //Indian

                 console.log(user);  // country is added

                 console.log(user['salary']); //100000

                 console.log(user['name'], user['job'], user['city']); //Sushin Musician undefined

                 console.log(typeof user); //object
                 console.log(typeof user['salary'], typeof user.isActive); //number 
                 

                 console.log('---------------');
                 //iterate the object: for ... in loop
                  for (let ele in user){
                        console.log(ele); // all keys are printed
                  }
                   for (let ele in user){
                        console.log(ele, "->", user[ele]); // all keys are printed
                        // console.log(user.ele); // undefinec
                  }
                  // for ...of with objects - typeerror : user is not iterable

                  /* for (let ele of user){ 
                        console.log(ele);
                  } */

                  let myUser = {
                        name : 'tom',
                        age : 40,
                        salary : 2333.45
                  };
                  console.log(myUser.name);
                  console.log(myUser);

                  //myUser = null; //null reference object

                  //console.log(myUser); // reference error : myuser is not defined
                  //console.log(myUser.name); // reference error : myuser is not defined

                  // myUser = undefined;
                  // console.log(myUser.name); // type error : Cannot read properties of undefined
                  console.log('--------------');

                  let newUser ={};
                  console.log(newUser.age); // undefined
                  let obj1 =  {
                        name : 'Leon',
                        age   : 40,
                        };

/*
GC is controlled by v8 engine.. When max limit is reached, then go to heap m7y and start destroying objects which are null reference or undefined reference or no refernce

e.g obj1 & newuser has reference. so will not be destroyed.

*/
{
      name : 'anu',
      age : 10
} // this is an object with no reference





              