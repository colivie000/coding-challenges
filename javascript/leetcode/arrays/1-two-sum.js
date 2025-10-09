/**
 * Platform: LeetCode
 * Problem: Two Sum (#1)
 * Difficulty: Easy
 * Category: Arrays
 * Language: JavaScript
 * 
 * Problem Statement:
 * Given an array 'nums' and a target, return the indices of the two numbers
 * such that they add up to the target.
 *
 * Example:
 * Input: [2,7,11,15], target = 9
 * Output: [0,1]
 */

/**
 * -----------------------
 * Solution 1: Brute Force
 * -----------------------
 * Time: O(n^2) → two nested loops to check all pairs
 * Space: O(1) → only constant extra variables
 * 
 * Algorithm:
 * - Loop through each element nums[i]
 * - For each nums[i], loop through elements after it nums[j]
 * - If nums[i] + nums[j] equals target, return [i,j]
 * 
 * Walkthrough:
 * nums = [2,7,11,15], target = 9
 * i=0 → nums[i]=2
 *   j=1 → nums[j]=7 → sum = 9 → return [0,1]
 * 
 * Why it works:
 * - By checking every pair, we guarantee finding the combination that sums to target.
 */
 var twoSumBruteForce = function(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) return [i, j];
        }
    }
};

/**
 * -----------------------
 * Solution 2: Optimized Hash Map
 * -----------------------
 * Time: O(n) → single pass with constant-time lookups in the hash map
 * Space: O(n) → storing elements in a hash map
 * 
 * Algorithm:
 * - Create a hash map to store numbers as keys and their indices as values
 * - Loop through nums:
 *     - Compute complement = target - nums[i]
 *     - If complement exists in the map, return [map[complement], i]
 *     - Otherwise, store nums[i] in the map
 * 
 * Walkthrough:
 * nums = [2,7,11,15], target = 9
 * map = {}
 * i=0 → nums[i]=2, complement=7 → not in map → store 2:0
 * i=1 → nums[i]=7, complement=2 → 2 in map → return [0,1]
 * 
 * Why it works:
 * - Using a hash map allows O(1) lookup for the complement, so we find the pair efficiently.
 */
var twoSumHashMap = function(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (map.has(complement)) return [map.get(complement), i];
        map.set(nums[i], i);
    }
};

/**
 * -----------------------
 * Solution 3: Sorting + Two Pointers
 * -----------------------
 * Time: O(n log n) → sorting takes O(n log n), two-pointer scan takes O(n)
 * Space: O(n) → extra array to keep track of original indices
 * 
 * Algorithm:
 * - Store nums with original indices: arr = nums.map((v,i) => [v,i])
 * - Sort arr by value
 * - Initialize two pointers: left=0, right=arr.length-1
 * - While left < right:
 *     - sum = arr[left][0] + arr[right][0]
 *     - If sum == target, return [arr[left][1], arr[right][1]]
 *     - If sum < target, move left++
 *     - If sum > target, move right--
 * 
 * Walkthrough:
 * nums = [2,7,11,15], target = 9
 * arr = [[2,0],[7,1],[11,2],[15,3]] → sorted same
 * left=0, right=3 → sum=2+15=17 → sum>9 → right--
 * left=0, right=2 → sum=2+11=13 → sum>9 → right--
 * left=0, right=1 → sum=2+7=9 → return [0,1]
 * 
 * Why it works:
 * - Sorting allows us to systematically check the smallest and largest values.
 * - Two-pointer technique ensures we find the target sum without checking all pairs.
 * - Original indices are preserved using auxiliary array.
 */
var twoSumTwoPointers = function(nums, target) {
    const arr = nums.map((v,i) => [v,i]);
    arr.sort((a,b) => a[0]-b[0]);

    let left = 0, right = arr.length - 1;
    while (left < right) {
        const sum = arr[left][0] + arr[right][0];
        if (sum === target) return [arr[left][1], arr[right][1]];
        else if (sum < target) left++;
        else right--;
    }
};

/**
 * -----------------------
 * Test Cases
 * -----------------------
 */
function runTests() {
    const tests = [
        { input: [2,7,11,15], target: 9, expected: [0,1] },
        { input: [3,2,4], target: 6, expected: [1,2] },
        { input: [3,3], target: 6, expected: [0,1] }
    ];

    for (const {input, target, expected} of tests) {
        console.log(`Input: ${input}  Target: ${target}`);
        console.log(`  Brute-Force Result: ${JSON.stringify(twoSumBruteForce(input, target))}  Expected: ${JSON.stringify(expected)}`);
        console.log(`  Hash-Map Result:    ${JSON.stringify(twoSumHashMap(input, target))}  Expected: ${JSON.stringify(expected)}`);
        console.log(`  Two-Pointer Result: ${JSON.stringify(twoSumTwoPointers(input, target))}  Expected: ${JSON.stringify(expected)}`);
        console.log('-----------------------------------');
    }
}

runTests();

/*
 * Notes:
 * - Brute-force: checks every pair → simple but slow for large arrays.
 * - Hash-map: reduces time complexity to O(n) using constant-time complement lookups.
 * - Two-pointer: works after sorting; preserves original indices with auxiliary array; O(n log n).
 * - Demonstrates trade-offs between time complexity, space, and simplicity.
 */
