// data structures

// array
let arr = [1, 2, 3, 4, 5]

// objects
let obj = {
    firstName: 'Lucy',
    lastName: 'Westerra'
}

let weather = ['rain', 'rain', 'rain', 'more rain', 'sun']

let any = [1, 2, 3, 3.14, 'McCarthy', true, false, ['John', 'McClane']]

let innerCircle = {
    highLord: 'Rhysand',
    second: 'Amren',
    third: 'The Morrigan',
    year: 500,
    currency: 3.14,
    isAlive: true,
    otherMembers: ['Cassian', 'Azriel', 'Feyre']
}

console.log(innerCircle['isAlive'])
console.log(innerCircle.isAlive)
console.log(innerCircle.otherMembers[1]);