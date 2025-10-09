/**
 * Platform: LeetCode
 * Problem: 3Sum (#15)
 * Difficulty: Medium
 * Category: Arrays
 * Language: JavaScript
 * 
 * Problem Statement:
 * Given an integer array 'nums', return all unique triplets [nums[i], nums[j], nums[k]] 
 * such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.
 * 
 * Notice that the solution set must not contain duplicate triplets.
 * 
 * Example:
 * Input: [-1,0,1,2,-1,-4]
 * Output: [[-1,-1,2],[-1,0,1]]
 */

/**
 * -----------------------
 * Solution 1: Brute Force
 * -----------------------
 * Time: O(n^3) → three nested loops
 * Space: O(1) extra → only result storage
 * 
 * Algorithm:
 * 1. Loop i from 0 to n-3
 * 2. Loop j from i+1 to n-2
 * 3. Loop k from j+1 to n-1
 * 4. If nums[i]+nums[j]+nums[k] === 0:
 *      - Sort triplet to handle unordered duplicates
 *      - Check result array to avoid duplicates
 *      - Push valid triplet
 * 5. Return result
 * 
 * Walkthrough:
 * nums = [-1,0,1,2,-1,-4]
 * i=0, j=1, k=2 → sum=0 → [-1,0,1] → push
 * i=0, j=1, k=4 → sum=0 → [-1,-1,2] → push
 * All other combinations skipped or duplicates
 * 
 * Why it works:
 * - Exhaustively checks all triplets
 * - Sorting each triplet before adding ensures consistent order for duplicate checks
 */
 var threeSumBruteForce = function(nums) {
    const result = [];
    const n = nums.length;

    for (let i = 0; i < n - 2; i++) {
        for (let j = i + 1; j < n - 1; j++) {
            for (let k = j + 1; k < n; k++) {
                if (nums[i] + nums[j] + nums[k] === 0) {
                    const triplet = [nums[i], nums[j], nums[k]].sort((a,b) => a-b);
                    if (!result.some(t => t[0] === triplet[0] && t[1] === triplet[1] && t[2] === triplet[2])) {
                        result.push(triplet);
                    }
                }
            }
        }
    }

    return result;
};

/**
 * ------------------------------
 * Solution 2: Optimal (Two Pointers)
 * ------------------------------
 * Time: O(n^2) → one loop + two-pointer scan
 * Space: O(1) extra → result storage not counted
 * 
 * Algorithm:
 * 1. Sort nums
 * 2. Loop i from 0 to n-3
 *      - Skip duplicate nums[i]
 *      - left = i+1, right = n-1
 *      - While left < right:
 *          - sum = nums[i]+nums[left]+nums[right]
 *          - sum == 0 → push triplet, move pointers, skip duplicates
 *          - sum < 0 → left++
 *          - sum > 0 → right--
 * 3. Return result
 * 
 * Walkthrough:
 * nums = [-1,0,1,2,-1,-4] → sorted [-4,-1,-1,0,1,2]
 * i=1 → nums[i]=-1, left=2 (-1), right=5 (2)
 * sum=0 → [-1,-1,2], move left++, right--, skip duplicates
 * left=3 (0), right=4 (1)
 * sum=0 → [-1,0,1], move pointers
 * 
 * Why it works:
 * - Sorting allows two-pointer scan
 * - sum < 0 / sum > 0 adjustments efficiently narrow search
 * - Skipping duplicates prevents repeated triplets
 */
var threeSumOptimal = function(nums) {
    const result = [];
    nums.sort((a, b) => a - b);

    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue;

        let left = i + 1;
        let right = nums.length - 1;

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                left++;
                right--;
                while (left < right && nums[left] === nums[left - 1]) left++;
                while (left < right && nums[right] === nums[right + 1]) right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
};

/**
 * ---------------------------------------
 * Solution 3: Hash Set to Avoid Duplicates
 * ---------------------------------------
 * Time: O(n^2) → outer loop + two-pointer scan
 * Space: O(n) → for hash set
 * 
 * Algorithm:
 * - Sort nums
 * - Loop i from 0 to n-3
 *     - Initialize a Set for seen triplets
 *     - left=i+1, right=n-1
 *     - While left<right:
 *         - sum = nums[i]+nums[left]+nums[right]
 *         - sum == 0 → create string key, push if not in set
 *         - sum < 0 → left++
 *         - sum > 0 → right--
 * - Return result
 * 
 * Why it works:
 * - Set guarantees no duplicate triplets
 * - Still O(n^2) time because of two-pointer scan
 * - Simpler duplicate handling than two-pointer skip logic
 */
function threeSumHashSet(nums) {
    const result = [];
    const n = nums.length;
    if (n < 3) return [];

    nums.sort((a, b) => a - b);

    for (let i = 0; i < n - 2; i++) {
        const seen = new Set();
        let left = i + 1, right = n - 1;

        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];

            if (sum === 0) {
                const key = `${nums[i]},${nums[left]},${nums[right]}`;
                if (!seen.has(key)) {
                    result.push([nums[i], nums[left], nums[right]]);
                    seen.add(key);
                }
                left++;
                right--;
            } else if (sum < 0) {
                left++;
            } else {
                right--;
            }
        }
    }

    return result;
}

/**
 * ----------------------
 * Test Cases
 * ----------------------
 */
function runTests() {
    const tests = [
        { input: [-1,0,1,2,-1,-4], expected: [[-1,-1,2],[-1,0,1]] },
        { input: [0,0,0], expected: [[0,0,0]] },
        { input: [-2,0,1,1,2], expected: [[-2,0,2],[-2,1,1]] },
        { input: [], expected: [] },
        { input: [0], expected: [] }
    ];

    for (const {input, expected} of tests) {
        console.log(`Input: ${input}`);
        console.log(`  Brute-Force Result: ${JSON.stringify(threeSumBruteForce(input))}, Expected: ${JSON.stringify(expected)}`);
        console.log(`  Optimal Result:     ${JSON.stringify(threeSumOptimal(input))}, Expected: ${JSON.stringify(expected)}`);
        console.log(`  HashSet Result:     ${JSON.stringify(threeSumHashSet(input))}, Expected: ${JSON.stringify(expected)}`);
        console.log('-----------------------------------');
    }
}

runTests();

/*
 * Notes:
 * - This problem demonstrates array scanning, sorting, two-pointer technique, and handling duplicates efficiently.
 * - Brute-force is simple but inefficient.
 * - Two-pointer method reduces complexity to O(n^2).
 * - Hash set variant simplifies duplicate handling with extra space.
 * - Sorting allows us to use the two-pointer technique efficiently.
 * - Checking `left < right` prevents unnecessary iterations once pointers meet.
 * - Skipping duplicates after adding a valid triplet ensures no duplicate triplets.
 * - The outer loop skipping duplicates prevents generating triplets starting with the same number multiple times.
 * - sum < 0 / sum > 0 adjustments do not need duplicate skipping since duplicates will be skipped in sum === 0 branch.
 * - This problem is categorized under Arrays and Two-Pointer patterns, sometimes Dynamic Programming.
 */
