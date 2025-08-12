// --- Task5
// Write a function isAnagram(str1, str2)
// str1 is a string, contains English letters.
// str2 the same.
// str1 is an anagram of str2 if the letters of the string can be repositioned 
// so that str1 will be the same as str2.

// examples: tok, kot -> true
// yellow - loelyw -> true
// ab abc -false
// xy - xv -false

// let str1 = 'tok',
//     str2 = 'kot'

// let str1 = 'yellow ',
//     str2 = 'loelyw '

let str1 = 'xv ',
    str2 = 'xv'

console.log(`${str1}, ${str2} -> ${isAnagram(str1, str2)}`)


function isAnagram(str1, str2) {
    str1 = str1.trim()
    str2 = str2.trim()

    if (str1.length !== str2.length) {
        return false
    }
    str1 = sortString(str1)
    str2 = sortString(str2)

    return str1 === str2
}


function sortString(string) {
    let cmpFunc = (a, b) => a > b ? +1 : -1
    return string.toLowerCase().split('').sort(cmpFunc).join('')
}

// function sortString(string) {
//     string = string.toLowerCase().split('')
//     for (let i = 0; i < string.length; i++) {
//         for (let j = 0; j < string.length; j++) {
//             if (string[j] > string[j + 1]) {
//                 let temp = string[j]
//                 string[j] = string[j + 1]
//                 string[j + 1] = temp
//             }
//         }
//     }
//     return string.join('')
// }


