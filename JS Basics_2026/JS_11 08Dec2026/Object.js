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
                  // for ...of with objects

                  




              