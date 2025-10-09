/**
 * Platform: LeetCode
 * Problem: Product of Array Except Self (#238)
 * Difficulty: Medium
 * Category: Arrays
 * Language: JavaScript
 * 
 * Problem Statement:
 * Given an integer array 'nums', return an array 'result' such that
 * result[i] is equal to the product of all the elements of nums except nums[i].
 * 
 * You must solve it **without using division** and in **O(n)** time.
 * 
 * Example:
 * Input: [1,2,3,4]
 * Output: [24,12,8,6]
 */

/**
 * -----------------------
 * Solution 1: Brute Force
 * -----------------------
 * Time: O(n^2)
 * Space: O(1) extra
 * 
 * Algorithm:
 * 1. Initialize result array of length n filled with 1.
 * 2. For each index i:
 *      - Multiply all nums[j] where j != i and store in result[i].
 * 3. Return result array.
 * 
 * Walkthrough / Diagram:
 * nums:   [1,2,3,4]
 * i=0: multiply 2*3*4 = 24 → result[0]=24
 * i=1: multiply 1*3*4 = 12 → result[1]=12
 * i=2: multiply 1*2*4 = 8  → result[2]=8
 * i=3: multiply 1*2*3 = 6  → result[3]=6
 * result: [24,12,8,6]
 * 
 * Why it works:
 * - Directly computes product except self by looping through all other elements.
 * - Simple but inefficient for large arrays.
 */
 function productExceptSelfBruteForce(nums) {
    const n = nums.length;
    const result = new Array(n).fill(1);

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i !== j) result[i] *= nums[j];
        }
    }
    return result;
}

/**
 * ---------------------------------------------
 * Solution 2: Optimized Prefix + Suffix (O(1) extra space)
 * ---------------------------------------------
 * Time: O(n)
 * Space: O(1) extra (excluding output array)
 * 
 * Algorithm:
 * 1. Initialize result array of length n filled with 1.
 * 2. Forward pass: multiply running prefix product into result[i].
 * 3. Backward pass: multiply running suffix product into result[i].
 * 4. Return result array.
 * 
 * Walkthrough / Diagram:
 * nums:   [1,2,3,4]
 * Forward (prefix):
 *   prefix=1
 *   i=0: result[0]=1 → prefix=1*1=1
 *   i=1: result[1]=1 → prefix=1*2=2
 *   i=2: result[2]=2 → prefix=2*3=6
 *   i=3: result[3]=6 → prefix=6*4=24
 * After prefix pass: result=[1,1,2,6]
 * 
 * Backward (suffix):
 *   suffix=1
 *   i=3: result[3]=6*1=6 → suffix=1*4=4
 *   i=2: result[2]=2*4=8 → suffix=4*3=12
 *   i=1: result[1]=1*12=12 → suffix=12*2=24
 *   i=0: result[0]=1*24=24 → suffix=24*1=24
 * result: [24,12,8,6]
 * 
 * Why it works:
 * - Prefix pass accumulates product of elements before i.
 * - Suffix pass multiplies product of elements after i.
 * - Each index receives correct product of all elements except self.
 */
function productExceptSelfOptimized(nums) {
    const n = nums.length;
    const result = new Array(n).fill(1);

    let prefix = 1;
    for (let i = 0; i < n; i++) {
        result[i] = prefix;
        prefix *= nums[i];
    }

    let suffix = 1;
    for (let i = n - 1; i >= 0; i--) {
        result[i] *= suffix;
        suffix *= nums[i];
    }

    return result;
}

/**
 * --------------------------------------------------------
 * Solution 3: Explicit Prefix & Suffix Arrays
 * --------------------------------------------------------
 * Time: O(n)
 * Space: O(n)
 * 
 * Algorithm:
 * 1. Build prefix array where prefix[i] = product of nums[0..i-1]
 * 2. Build suffix array where suffix[i] = product of nums[i+1..n-1]
 * 3. result[i] = prefix[i] * suffix[i] for all i
 * 4. Return result
 * 
 * Walkthrough / Diagram:
 * nums:   [1,2,3,4]
 * prefix: [1,1,2,6]   // product of elements before i
 * suffix: [24,12,4,1] // product of elements after i
 * result: [24,12,8,6]
 * 
 * Why it works:
 * - Splits the problem into prefix and suffix products.
 * - Easier to understand/debug.
 * - Less space-efficient than Solution 2 but clearer.
 */
function productExceptSelfPrefixSuffix(nums) {
    const n = nums.length;
    const prefix = new Array(n).fill(1);
    const suffix = new Array(n).fill(1);
    const result = new Array(n).fill(1);

    for (let i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] * nums[i - 1];
    }

    for (let i = n - 2; i >= 0; i--) {
        suffix[i] = suffix[i + 1] * nums[i + 1];
    }

    for (let i = 0; i < n; i++) {
        result[i] = prefix[i] * suffix[i];
    }

    return result;
}

/* ------------------
 * Test Cases
 * ------------------ */
const testArray = [1,2,3,4];
console.log(productExceptSelfBruteForce(testArray));     // [24,12,8,6]
console.log(productExceptSelfOptimized(testArray));      // [24,12,8,6]
console.log(productExceptSelfPrefixSuffix(testArray));   // [24,12,8,6]

/*
 * Notes:
 * - Brute-force solution uses nested loops to multiply all numbers except current.
 * - Optimal solutions use prefix and suffix products:
 *     - First pass fills result[i] with product of numbers before index i
 *     - Second pass multiplies result[i] by product of numbers after index i
 * - Variant 1: Brute Force -> Simple but too slow (O(n^2))
 * - Variant 2: Prefix + Suffix (optimized space) -> O(n) time, O(1) space (excluding result)
 * - Variant 3: Explicit Prefix & Suffix arrays -> O(n) time, O(n) space, clearer logic
 * - No division is used, and zeros/duplicates are handled correctly.
 * - Demonstrates array manipulation and the "prefix-suffix" pattern.
 */
