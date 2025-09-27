import React from "react";
let a=1;
switch(a){
 case 1:
    console.log("hallo oWo");
    break;
 case 2:
    console.log("yah boi UwU");
    break;
 case 3:
    console.log("(.)(.)");
    break;
 case 4:
    console.log("(())");
    break;
    default:
      console.log("NIGGA KEEP IT UNDER FOUR!!!")
      break;
}
function fantastic(){
}
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}
function sayBye() {
  console.log("Goodbye!");
}
greet("Saran", sayBye);
sayBye();
//callback function
function sum(a, b) {
  return a + b;
}
console.log(sum(2, 8));
function share(a, callback) {
  console.log(a);
  callback(); 
}
function share2() {
  console.log("this section is share 2");
}
share(3, share2);
//nested function
function nest() {
  return function nested() {
    console.log("this is nested function");
  };
}
let inner = nest(); 
inner(); 
function curr(a) {
  return function(b) {
    console.log(a + b);
    return a + b;      
  };
}
let addWith5 = curr(5);
addWith5(10);
//add function
function add(a){
   function add2(b){
      return a+b;
   }
   add2();
}
add(2,3);
export default fantastic;