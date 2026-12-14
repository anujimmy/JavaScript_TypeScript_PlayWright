let a = 10;
function createData(){
      a = 20; //let a = 20 
      console.log(a);
}
a = 40;
createData(a);
console.log(a);