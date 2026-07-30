//normal way
// console.log(addone(1));
// function addone(a){
//     console.log("h");
//     return a+1;
// }

//arrow:-v
const addone =(a)=> a+1;
console.log(addone(1));

/*
Feature               Normal Function                                            Arrow Function
Hoisting              Fully hoisted. Can be called before definition.            Not hoisted (because it's stored in a const). Cannot be called before definition.)
The this Keyword      Creates its own this context based on how it is called.    Does NOT have its own this. It inherits this from the surrounding scope.
