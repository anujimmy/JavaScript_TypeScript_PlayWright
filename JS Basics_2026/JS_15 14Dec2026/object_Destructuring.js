//destructuring with objects
// pairs : K-V : 4
let user = {
      name: 'peter',
      age : 35,
      salary : 100,
      city : 'LA'
}

let { name1, age ,username , city } = user
// user provides 4 KV pairs but the we are only interested in 2. Only those values which are available in the object

console.log(name1, age, username ,city);

// Use the same keys which are there in the variables

let {salary} = user;
console.log(salary);


//rename the variables using :

let { name:myname} =user;
console.log(myname);
// console.log(name); //reference error :name is not defined

let person = {
      name : 'Sri',
      age : 30,
      salary : 34.44,
      isActive : true,
      city : 'Bangalore'
}
// we need to print only name, age and isActive of the person object
// function getPersonDetails(personObj){
//       console.log(personObj.name, ";", personObj.age, ";", personObj.isActive);
// }

// getPersonDetails(person);

//// the above code however is not object destructuring

function getPersonDetails({name : myName, age : MyAge, isActive}){
      console.log(myName, ";" , MyAge ,";", isActive);
}

getPersonDetails(person); // complete object person is given to the function

// the above code is object destructuring


let customer = {
      Name : 'Sherlock Homes',
      Age : 25,
      salary : 34.44,
      isActive : true,
      city : 'London',

      Address : {
            Unit: '221B',
            Street : 'Baker Street',
            City : 'London',
            PostCode : 'NW1 6XE',
            Location :{
                  lat : 101.11,
                  long : 23.44
            }
      }
}

/*
let {Name, Age, isActive,Address:{City, Unit, lat} } = customer;
console.log(Name, Age, isActive, Unit, City, lat); // Sherlock Homes 25 true 221B London undefined

// lat is undefined */
let {Name, Age, isActive,Address:{City, Unit, Location:{lat, long}} } = customer;
console.log(Name, Age, isActive, Unit, City, lat, long);


let student = {
      userid : 'myself',
      howOld: 38,
      skills : ['playwright', 'selenium']
}

console.log(student.skills);

let {userid , howOld, skills :[skill1, skill2]} = student;
console.log(userid, howOld,  skill1, skill2);

console.log(student.skills[0]);// not destructuring simple printing.


