// problem: Contains Duplicate

//Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.

let nums = [1, 2, 3, 4, 5, 4, 6, 7, 8];

const DuplicateArrayelements = (nums) => {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] === nums[j]) {
                return true
            }
        }
    }

    return false
}

// console.log(DuplicateArrayelements(nums))


// //problem count character  number 
// j : 1 , a: 2      

const word = "Cloudpacer Cloudbaser Clouding";

const frequency = {};

function CountChar(word, frequency) {
    for (let i = 0; i < word.length; i++) {
        let char = word[i];
        if (frequency[char]) {
            frequency[char] = frequency[char] + 1;
        } else {
            frequency[char] = 1
        }
    }

    return frequency
}

console.log(CountChar(word, frequency))