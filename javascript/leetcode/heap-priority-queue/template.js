/**
 * Platform: LeetCode
 * Problem: [Problem Name] ([#Problem Number])
 * Difficulty: [Easy / Medium / Hard]
 * Category: Heap-Priority-Queue
 * Language: JavaScript
 * 
 * Problem Statement:
 * [Briefly restate the problem in your own words.
 * Mention what the function must do, inputs, and expected outputs.
 * Include constraints or special conditions if relevant.]
 * 
 * Example:
 * Input: ...
 * Output: ...
 * Explanation: ...
 */

/**
 * -----------------------------
 * Solution [#]: [Name / Strategy]
 * -----------------------------
 * Time: O(...)
 * Space: O(...)
 * 
 * Idea / Key Insight:
 * [Explain the intuition behind your approach — what’s the core logic?
 * Mention the key principle: e.g., prefix sums, sliding window, binary search, etc.]
 * 
 * Algorithm:
 * 1. [Step 1 — Initialization / setup]
 * 2. [Step 2 — Main logic / iteration / computation]
 * 3. [Step 3 — Use of data structures or optimization]
 * 4. [Step 4 — Final computation / return result]
 * 
 * Why It Works:
 * [Explain why this approach guarantees correctness.
 * Link reasoning to the underlying pattern or property that holds true.]
 * 
 * Walkthrough:
 * Example: [Use a small example input]
 * - Step 1: ...
 * - Step 2: ...
 * - Step 3: ...
 * - Result: ...
 */
 var [functionName] = function([parameters]) {
    // --- Initialization ---
    // Define data structures, prefix arrays, or variables
    let result = 0;

    // --- Main Logic ---
    // Core iterative or recursive process
    for (let i = 0; i < [length]; i++) {
        // ...
    }

    // --- Return Result ---
    return result;
};

/**
 * -----------------------------
 * Helper Functions (Optional)
 * -----------------------------
 * Define reusable utility functions here.
 */

/**
 * Example: lowerBound (Binary Search)
 * Finds the first index in `arr` where value >= target.
 * Time: O(log n)
 */
function lowerBound(arr, target) {
    let left = 0, right = arr.length;
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] < target) left = mid + 1;
        else right = mid;
    }
    return left;
}

/**
 * Example: insertSorted
 * Inserts `val` into sorted `arr` at correct position.
 * Time: O(log n) search + O(n) insertion (for arrays)
 */
function insertSorted(arr, val) {
    let idx = lowerBound(arr, val);
    arr.splice(idx, 0, val);
}

/*
 * -----------------------------
 * Notes:
 * -----------------------------
 * - [Highlight special implementation details or potential pitfalls]
 * - [Mention how the algorithm behaves in edge cases]
 * - [Add testing tips or optimization thoughts]
 *
 * -----------------------------
 * Other Variants / Further Thoughts:
 * -----------------------------
 * - [Variant 1: Description of alternative approach]
 * - [Variant 2: Possible use of different data structures or algorithms]
 * - [Variant 3: Edge-case-specific optimizations]
 * 
 * -----------------------------
 * Summary:
 * -----------------------------
 * ✅ Approach 1 — [short description]
 * ✅ Approach 2 — [short description]
 * ✅ Optimal — [short description]
 * 
 * Key Insight:
 * [One-line summary of why the final solution works efficiently]
 */

