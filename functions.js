function getLarger(a, b) {
    if (a > b) {
        return a
    } else {
        return b
    }
}

console.log(getLarger(2,3))

const getLargerArrow = (a,b) => {
    if (a > b) {
        return a
    } else {
        return b
    }
}

console.log(getLargerArrow(7,5))

const square = a => a ** 2

console.log(square(5))