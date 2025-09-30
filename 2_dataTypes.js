// Primitive Data Types : String, Number, Boolean, Null, Undefined, BigInt, Symbol 
// Reference Data Types : Arrays, Objects, Functions

// Reference Datatypes usually have (),{},[]

// Primitive datatypes are stored in stack memory and always give a copy for manipulation and original remains unaffected
// Reference datatypes are stored in heap memory and when called give the reference to the original stored in heap
// Reference datatype variables have their name and declaration stored in stack memory however the value is stored in the heap

let a =[1,2,4]
let b=a;
b[0]++;
console.log(a); //op: [2,2,4] as te "b" stores reference to "a"

let x="harry";
let y=x;
y= "Dan";
console.log(x); //op: harry , coz primitive datatypes can be changed as only the value is stored 

//Type Conversion

console.log("1"+2);   //12
console.log(1+"2");   //12
console.log("1"+2+2); //122
console.log((1+2+"2")); //32
// Because in JS like Java the first value determines the preferred type of Conversion (all will be type String)
let str = "32"
let num = Number(str);
console.log(num); //32
console.log(typeof(num)); //op: number

let str2 = "32aa"
let num2 = Number(str2);
console.log(num2); //NaN (Not a Number)
console.log(typeof(num2)); //op: number

//Type Comparison

console.log("2">1); // true
console.log("02">1);// true 
//Reason is "2" and "02" both are converted into Number type by js

console.log(null>0); //false
console.log(null==0); //false
console.log(null>=0); //true
// why ? because equality operators ==,!= and comparison operator (>,<,>=,<=) work differently
// Comparisons convert null to a number, treating it as 0;
// That's why null>=0 is true and null>0 is false

//"===" strict check, doesn't allow implicit conversion and checks the value as well as the datatype

