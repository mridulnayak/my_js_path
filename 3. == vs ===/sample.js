// #loose equality
console.log(5 == "5");          // true  (JS converts the string "5" to a number)
console.log(0 == false);        // true  (JS converts boolean false to the number 0)
console.log(null == undefined); // true  (JS treats these two empty values as loosely equal)

//#The === operator checks if BOTH the value and the data type are exactly the same.
// It performs zero background conversion. If the types do not match, it immediately throws it out and returns false.
console.log(5 === "5");          // false (Number vs String)
console.log(0 === false);        // false (Number vs Boolean)
console.log(null === undefined); // false (Null object vs Undefined)

// #Even though they look identical, arrays and objects are Non-Primitives (stored in the Heap). When you compare them using == or ===,
// JavaScript does not look at the numbers inside. It only checks: "Are these pointing to the exact same memory address?"
// Because you created two separate arrays,
// they have different addresses, so the answer is always false.
console.log([1, 2] == [1, 2]);   // false
console.log([1, 2] === [1, 2]);  // false
// The Golden Rule for Backend & Frontend: Always use === in your code.
// Relying on == leads to unpredictable bugs because JavaScript's automatic type conversion has bizarre historical rules.