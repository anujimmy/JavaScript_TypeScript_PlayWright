
//calling a function by its name
function test ()
{
      console.log('test.....');
}
test();

//Anonymous function has no name
//Usecases : will be used in callbacks
//no name...
//only expression name..


let print = function ()
{
      console.log('Hello world !!!');
}
// print is the expression name & we call the function using the expression name
print();

let add = function (a, b)
{
      return a + b;
}

console.log(add(100, 200));

//WAF to implement Crossbrowser 

let launchBrowser = function (strBrowserName)
{
      switch (strBrowserName.trim().toLowerCase())
      {
            case 'chrome':
                  console.log('launch chrome');
                  return true;
            case 'firefox':
                  console.log('launch firefox');
                  return true;
            case 'safari':
                  console.log('launch safari');
                  return true;
            case 'edge':
                  console.log('launch edge');
                  return true;
            default:
                  console.log('invalid browser - ', strBrowserName);
                  return false;
      }
}

if (launchBrowser('chrome')){
      console.log('Chrome launched - Enter URL');
} else{
      console.log('Failed to launch Chrome - no URL entered');
}

