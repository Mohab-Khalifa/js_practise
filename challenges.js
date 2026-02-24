// Write a short program that does the following

/* 
Declares a constant, num, with a value of their choice
If value is greater than
*/

// const num = 3

// if (num === 7) {
//     console.log("Exact");
// } else if (num >= 11) {
//     console.log("High");
// } else if (num < 3) {
//     console.log("Low");
// } else if (num < 11 && num > 3) {
//     console.log("Medium");
// } 


/*

Challenge 2 - loops

*/


for (let i=1; i<31; i++){
    if (i < 10) {
        console.log("A");
    } else if (i > 20) {
        console.log("C");
    } else {
        console.log("B");
    } 
}

// Challenge 3 - functions

function farewell (name) {
    return `Goodbye forever, ${name}`
}

console.log(farewell("Mohab"))

// Challenge 4
function countDown(start, stop, final) {
    for (let i=start; i>=stop; i--) {
        if (i == stop) {
            console.log(final)
        } else {
            console.log(i)
        }
    }
}

countDown(10, 0, "Blastoff!!!")


// Challenge 5

function countTarget(arr, target){
    let count = 0
    for (let i=0; i<arr.length; i++) {
        if (arr[i] === target) {
            count++
        }
    }

    return {
        success: count > 0,
        count: count
    }
}

console.log(countTarget([1, 2, 3, 1], 1));