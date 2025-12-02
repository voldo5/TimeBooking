function getRandomNumber(size) {
    return Math.floor(Math.random() * size);
}

function getRandomIntFromTo(from, to) {
    var size = to - from + 1;
    return from + getRandomNumber(size);
}


module.exports = {
    getRandomNumber,
    getRandomIntFromTo,
}