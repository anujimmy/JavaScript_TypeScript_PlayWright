
function getCustomerDetails({firstname,lastname,bookingID, Adults,Children,Rooms,Discounts,additionalNotes}){
      console.log('Hi ', firstname, lastname, 'Your BookingID : ',bookingID,' is ready.');
      console.log(Rooms, ' Room for ', Adults ,' adults ',Children, 'children  will be ready.');
}
function getBookingDates({bookingDates : {checkInDate, checkOutDate} }){
      console.log('Your check-in & check-out dates are',checkInDate,checkOutDate);
}

function getPropertyDetails({PropertyDetails:{propertyname,addressline1,Town,PLZ,Country}}){
      console.log('Property name is :' + propertyname);
      console.log('Its located at :' + addressline1 ,',',Town,',',PLZ,',',Country);

}


function calulatePendingAmount({totalprice,depositAmount, depositpaid,currency}){
      let pendingAmt = 0;
      if (depositpaid){
            pendingAmt = totalprice - depositAmount;
      }else{
            pendingAmt = totalprice;
      }
      console.log('Pending amount to be paid at the property is ', pendingAmt, currency);
}

function getPropertyPaymentMethods({PropertyDetails:{paymentMethodsAccepted:[m1,m2,,m4]} }){
      console.log('Available payment methods are : ',m1,m2,m4);
}


function setSMSContent(){

      let bookingDetails = {
      bookingID : 1723676129,
      firstname : 'Sherlock',
      lastname : 'Holmes',
      emailaddress : 'contactus@sherlockholmes.com',
      bookingDates :{
            checkInDate : '2026-12-28',
            checkOutDate: '2027-01-12',
            freeCancellationDate : '2026-12-26'
      },
      totalprice: 2200,
      Adults : 2,
      Children : 0,
      Rooms : 2,
      PurposeOfStay : 'Work',
      currency : 'CHF',
      depositpaid : true,
      depositAmount : 1100,
      paymentMethod : 'Card',
      PropertyDetails:{
            propertyname : 'The HYATT TEST',
            addressline1 : 'TestStrasse123',
            Town : 'TestTown',
            PLZ : '5788',
            Country: 'Switzerland',
            paymentMethodsAccepted: ['CASH','VISA','MASTERCARD','GOOGLEPAY','TWINT']
      },
      additionalNotes : 'River facing Suite if possible, upgrade to suite if possible',
      Discounts : 'members-only-price',
      totalPrice : 2800
}

      getCustomerDetails(bookingDetails);
      getPropertyDetails(bookingDetails);
      getBookingDates(bookingDetails);
      calulatePendingAmount(bookingDetails);
      getPropertyPaymentMethods(bookingDetails);
}

setSMSContent();
