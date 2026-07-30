//immediately invoked function expression 
// made like = ()();
//make it run just after writing 

(function CON(){
    console.log(`DB CONNECTED`);
})();

((name)=>{
    console.log(`DB-2 CONNECTED ,${name}`);
})('Mridul')