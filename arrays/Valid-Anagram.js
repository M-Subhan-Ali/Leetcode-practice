// Valid Anagram


//Given two strings s and t, return true if t is an anagram of s, and false otherwise.

//An anagram means both strings contain exactly the same characters with the same frequencies, but their order can be different.

const s = "anagram";

const t = "nagaram";

function ValidAnagram(s, t) {
    if (s.length !== t.length) {
        return false
    }

    const count = {};

    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        count[char] = (count[char] || 0) + 1;
    }

    for (let i = 0; i < t.length; i++) {
        const char = t[i];
        if (!count[char]) {
            return false
        }

        count[char]--;

    }

    return true;

}


console.log(ValidAnagram(s, t));

