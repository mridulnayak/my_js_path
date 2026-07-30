var a = 5;
var a = 6;
console.log(a);//no error 
let b = 4;
let b = 1;//error 
b = 2;
console.log(b);
const c = 3;
c = 4; //error
console.log(c);

console.log(da);
const da = function d(){
    console.log("hello");
}
da();

function one(){
    const e = "f1";
    function two(){
        console.log(f);
        var f = "f2";
        console.log(e);
        console.log(f);
    }
    two();
    console.log(e);
  
}
one();
if (true) {
    var a = "I can escape!";
    let b = "I am trapped";
}
console.log(a); // "I can escape!" (var ignores the block)
console.log(b); // ReferenceError: b is not defined
