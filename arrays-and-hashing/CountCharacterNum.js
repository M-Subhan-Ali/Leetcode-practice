//problem count character  number 

const counterCharName = "javascript";

const frequency = {};

function CountChar(counterCharName, frequency) {
    for (let i = 0; i < counterCharName.length; i++) {
        const char = counterCharName[i];

        if (frequency[char]) {
            frequency[char] = frequency[char] + 1;
        } else {
            frequency[char] = 1
        }
    }
    return frequency
}

console.log(CountChar(counterCharName, frequency))
// console.log(frequency)