//Var is for variables (older) Not Recommended 
//Var have functional scope and can be accessed anywhere in the function it is declared in.

//Let is also used for variables (Newer ES6) Recommended (Block Scoped)

//Const is for constants and is immutable 

function myFnc() {
    for(var i=0; i<10; i++){
        console.log(i);
    }
    console.log(`var i outside of for loop : ${i}`);
}

myFnc(); //op: 1 2 3 4 5 6 7 8 9 (text with i=10) i is accessible even outside the scope of the for loop

function myNewFnc() {
    for(let i=0; i<10; i++){
        console.log(i);
    }
    console.log(`let i outside of the for loop : ${i}`);
}

myNewFnc(); //op: 1 2 3 4 5 6 7 8 9 (error with i=undefined) i is inaccessible outside the scope of the for loop