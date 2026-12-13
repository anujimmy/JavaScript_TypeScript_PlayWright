function getProductInfo(){
      let productInfo = ['imac',1000,true,800,'apple','2026'];
      return productInfo;
}

console.log(getProductInfo().length);
console.log(getProductInfo()[0]);

let arr = getProductInfo();
console.log(arr);
console.log(arr.length);

// function can only return 1 value always , we need to determine what it needs to return - boolean / number/ string or Array etc
