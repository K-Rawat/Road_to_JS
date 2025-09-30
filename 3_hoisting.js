/*
js have hoisting, which means variables can be accessed even before declaration and defining.
Reason being on compiling the js moves all the declarations to the top i.e.

console.log("hello")
var a =12;

becomes

var a;
console.log("hello")
a=12;
*/

console.log(a);
var a=12;

// this will work, however it will give the value undefined in console instead of 12;
// NOTE: var, arrow function, function as variable get undefined and others get a ReferenceError