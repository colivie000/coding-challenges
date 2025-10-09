/**
 * Platform: LeetCode
 * Problem: Trapping Rain Water (#42)
 * Difficulty: Hard
 * Category: Arrays
 * Language: JavaScript
 * 
 * Problem Statement:
 * Given n non-negative integers representing an elevation map where the width of each bar is 1, 
 * compute how much water it can trap after raining.
 * 
 * Example:
 * Input: [0,1,0,2,1,0,1,3,2,1,2,1]
 * Output: 6
 * 
 * Constraints:
 * - 1 <= height.length <= 2 * 10^4
 * - 0 <= height[i] <= 10^5
 */


/**
 * -----------------------
 * Solution 1: Brute Force
 * -----------------------
 * Time: O(n^2) → For each index, scan the entire left side and entire right side to find max heights
 * Space: O(1) → Only constant extra variables
 * 
 * Algorithm:
 * - For each index i:
 *   - Find the maximum height to the left of i
 *   - Find the maximum height to the right of i
 *   - Water trapped at i = min(maxLeft, maxRight) - height[i]
 * - Accumulate the trapped water
 * 
 * Walkthrough:
 *   height = [0,1,0,2]
 *   i=2 (height=0):
 *     maxLeft=1, maxRight=2
 *     trapped = min(1,2) - 0 = 1
 *   total = 1
 * 
 * Why it works:
 * - Water at index i is limited by the shortest boundary wall around it.
 * - Brute force checks all possible walls for each index.
 */
 var trapBruteForce = function(height) {
    let n = height.length;
    let result = 0;
    for (let i = 0; i < n; i++) {
        let maxLeft = 0, maxRight = 0;
        for (let l = i; l >= 0; l--) {
            maxLeft = Math.max(maxLeft, height[l]);
        }
        for (let r = i; r < n; r++) {
            maxRight = Math.max(maxRight, height[r]);
        }
        result += Math.min(maxLeft, maxRight) - height[i];
    }
    return result;
};


/**
 * -----------------------------
 * Solution 2: Prefix + Suffix Arrays
 * -----------------------------
 * Time: O(n) → Build prefix and suffix arrays in O(n), then one final pass
 * Space: O(n) → Extra arrays to store maxLeft and maxRight
 * 
 * Algorithm:
 * - Precompute maxLeft[i] = tallest bar to the left
 * - Precompute maxRight[i] = tallest bar to the right
 * - For each index i:
 *     trapped = min(maxLeft[i], maxRight[i]) - height[i]
 * 
 * Walkthrough:
 *   height = [0,1,0,2,1]
 *   maxLeft =  [0,1,1,2,2]
 *   maxRight = [2,2,2,2,1]
 *   trapped =  [0,0,1,0,0] → total=1
 * 
 * Why it works:
 * - We avoid recomputing maxLeft and maxRight by storing them.
 * - Each trapped water value depends only on the local max walls.
 */
var trapWithArrays = function(height) {
    let n = height.length;
    if (n === 0) return 0;

    let maxLeft = new Array(n).fill(0);
    let maxRight = new Array(n).fill(0);

    maxLeft[0] = height[0];
    for (let i = 1; i < n; i++) {
        maxLeft[i] = Math.max(maxLeft[i-1], height[i]);
    }

    maxRight[n-1] = height[n-1];
    for (let i = n-2; i >= 0; i--) {
        maxRight[i] = Math.max(maxRight[i+1], height[i]);
    }

    let result = 0;
    for (let i = 0; i < n; i++) {
        result += Math.min(maxLeft[i], maxRight[i]) - height[i];
    }
    return result;
};


/**
 * -------------------------------------------
 * Solution 3: Two Pointers (Optimized O(1) Space)
 * -------------------------------------------
 * Time: O(n) → Each index is visited once
 * Space: O(1) → Only a few variables for pointers and max tracking
 * 
 * Algorithm:
 * - Initialize two pointers (left=0, right=n-1)
 * - Maintain the current maximum height seen from the left (maxLeft) and from the right (maxRight)
 * - While left <= right:
 *     - If height[left] <= height[right]:
 *         - If height[left] >= maxLeft, update maxLeft
 *         - Else add maxLeft - height[left] to result
 *         - Move left++
 *     - Else:
 *         - If height[right] >= maxRight, update maxRight
 *         - Else add maxRight - height[right] to result
 *         - Move right--
 * 
 * Walkthrough:
 *   height = [0,1,0,2,1,0,1,3]
 *   Process indices while adjusting maxLeft/maxRight
 *   Accumulate trapped water = 6
 * 
 * Idea:
 * - Instead of precomputing arrays, maintain two pointers (left and right) and the max height seen so far from both ends.
 * - At each step, move the pointer at the smaller height inward.
 * - Water trapped at that pointer = maxSoFar - height[pointer].
 * 
 * Why it works:
 * - The smaller boundary side always determines the water trapped.
 * - By always moving the smaller pointer, we ensure we never underestimate trapped water.
 * - Once processed, that boundary is guaranteed not to contribute more water later.
 * - If height[left] < height[right], then we know:
 *      - The right side has a taller wall somewhere (at least height[right]),
 *      - So the water trapped at left depends only on maxLeft.
 *      - We don’t need to look further right yet.
 * This greedy choice works because the shorter side always limits the water.
 */
var trapTwoPointer = function(height) {
    let left = 0, right = height.length - 1;
    let maxLeft = 0, maxRight = 0;
    let result = 0;

    while (left <= right) {
        if (height[left] <= height[right]) {
            if (height[left] >= maxLeft) {
                maxLeft = height[left];
            } else {
                result += maxLeft - height[left];
            }
            left++;
        } else {
            if (height[right] >= maxRight) {
                maxRight = height[right];
            } else {
                result += maxRight - height[right];
            }
            right--;
        }
    }
    return result;
};


/*
 * Notes:
 * - Brute Force is simple but slow: O(n^2).
 * - Prefix/Suffix Arrays optimize to O(n) time with O(n) space.
 * - Two-Pointer method is optimal: O(n) time and O(1) space.
 * - Key observation: water trapped at index i depends on 
 *   min(maxLeft, maxRight) - height[i].
 * - Classic "prefix-suffix" and "two-pointer greedy" problem.
 */
