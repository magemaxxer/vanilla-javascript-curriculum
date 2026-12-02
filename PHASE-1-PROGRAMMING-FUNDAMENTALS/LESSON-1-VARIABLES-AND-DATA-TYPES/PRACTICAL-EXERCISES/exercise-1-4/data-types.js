let bigInt = 12345678910111213141516;
let classSize = 30;
let className = 'Biology 1'
let studentAttendance = true;
let studentStatus = null;
let studentEnjoyment;

console.log(typeof(bigInt))
console.log(typeof(classSize))
console.log(typeof(className))
console.log(typeof(studentAttendance))
console.log(typeof(studentStatus))
console.log(typeof(studentEnjoyment))

// null returns as object unless explicitly defined as below

if (studentStatus === null) {
    console.log(true);
} else {
    console.log(false);
}