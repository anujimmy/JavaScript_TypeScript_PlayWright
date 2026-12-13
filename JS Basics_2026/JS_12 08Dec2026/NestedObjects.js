let myCustomer= {
      name : 'Mohanlal Vishwanathan',
      OtherName : 'lalettan',
      age : 66,
      phone : 9876541452,
      salary : 485125,

      address :{
            flatNo: 23,
            houseName : 'aashirvaad',
            addressLine1 : '123 Street',
            city: 'Chennai',
            ZIP: 685745,
            info:{
                  requirement1 : 'digital transformation of thecompleteactor.com'           
            }
      },
      FilmDetails:{
            bestGrossingFilm : 'Lucifer',
            myFavoriteMovie : 'Bharatham',
            latestMovie :'athimanoharam'
      }
}

console.log(myCustomer.FilmDetails.myFavoriteMovie);
console.log(myCustomer.name);
console.log(myCustomer.address.info.requirement1);//


// iteration

/*for(let ele in myCustomer){
      console.log(myCustomer[ele]);
}*/

myCustomer['address'].info.requirement1 = "edited new requirement came";

console.log(myCustomer.address.info.requirement1);

console.log(myCustomer.FilmDetails['bestGrossingFilm']);

console.log(myCustomer['FilmDetails']['latestMovie']);
console.log(Object.getOwnPropertyNames(myCustomer));







