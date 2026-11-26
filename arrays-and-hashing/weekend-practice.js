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

console.log(DuplicateArrayelements(nums))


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



//Question
// You are given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
// You may assume that each input would have exactly one solution, and you may not use the same element twice.
// You can return the answer in any order.

// Example 1:
// Input: nums = [2,7,11,15], target = 9
// Output: [0,1]
// Explanation:
// The sum of nums[0] and nums[1] is 2 + 7 = 9, which equals the target. Therefore, the indices [0, 1] are returned.


const nummbers = [2, 7, 11, 15];

const target = 26;

function twoSum(nummbers, target) {
    for (let i = 0; i < nummbers.length; i++) {
        for (let j = i + 1; j < nummbers.length; j++) {
            if (nummbers[i] + nummbers[j] == target) {
                return [i, j]
            }
        }
    }
    return []
}

console.log(twoSum(nummbers, target))