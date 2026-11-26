//Given an integer x, return true if x is a palindrome, and false otherwise.

const x = 4224;
function palindromeNum(x) {
    const numToString = String(x)
    const reverse = numToString.split("").reverse().join("");
    if (reverse === numToString) {
        return true
    } else { return false }

}
console.log(palindromeNum(x))