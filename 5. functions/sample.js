//functions are fully hoisted !
console.log(addone(1));
function addone(a){
    console.log("h");
    return a+1;
}

// Crucial Backend Rule: If a function does not have a return statement, it automatically returns undefined.
// If your Express API route handlers are returning empty screens,
// it is usually because you forgot to write return res.send(data).