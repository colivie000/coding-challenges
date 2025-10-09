/**
 * Platform: LeetCode
 * Problem: Max Sum of Rectangle No Larger Than K (#363)
 * Difficulty: Hard
 * Category: Arrays
 * Language: JavaScript
 * 
 * Problem Statement:
 * Given an m x n matrix 'matrix' and an integer k, return the maximum sum of a rectangle
 * in the matrix such that its sum is no larger than k.
 * 
 * It is guaranteed that there will be at least one rectangle with sum ≤ k.
 * 
 * Example:
 * Input: matrix = [[1,0,1],[0,-2,3]], k = 2
 * Output: 2
 * Explanation: The rectangle [[1,0,1]] has sum 2 ≤ k.
 * 
 * Approaches:
 * 1. Brute Force
 * 2. Prefix Sum Rectangle
 * 3. Column Compression + Max Subarray ≤ k (Optimized)
 */

/**
 * -----------------------------
 * Solution 1: Brute Force (Check All Rectangles)
 * -----------------------------
 * Time: O(m² * n² * max(m,n)) — 
 *  - There are O(m² * n²) rectangles.
 *  - Each rectangle takes O(max(m,n)) to compute its sum.
 * Space: O(1)
 * 
 * Idea / Key Insight:
 * - Enumerate every possible rectangle and compute its sum directly.
 * - Guaranteed to find the correct max ≤ k, but extremely slow.
 * 
 * Algorithm:
 * 1. Loop over all pairs of rows (row1, row2).
 * 2. Loop over all pairs of columns (col1, col2).
 * 3. For each rectangle defined by (row1, col1) to (row2, col2), sum all elements.
 * 4. If sum ≤ k, update maxSum.
 * 
 * Why It Works:
 * - This method exhaustively checks every possible rectangle.
 * - It’s simple and always correct, though not practical for large inputs.
 * 
 * Walkthrough:
 * matrix = [
 *   [1,0,1],
 *   [0,-2,3]
 * ], k = 2
 * Rectangle (0,0)-(0,2) → sum = 2 ≤ k → maxSum = 2
 * Rectangle (1,0)-(1,2) → sum = 1 ≤ k → maxSum stays 2
 */
 var maxSumSubmatrixBruteForce = function(matrix, k) {
    const m = matrix.length;
    const n = matrix[0].length;
    let maxSum = -Infinity;

    for (let row1 = 0; row1 < m; row1++) {
        for (let col1 = 0; col1 < n; col1++) {
            for (let row2 = row1; row2 < m; row2++) {
                for (let col2 = col1; col2 < n; col2++) {
                    let sum = 0;
                    for (let i = row1; i <= row2; i++) {
                        for (let j = col1; j <= col2; j++) {
                            sum += matrix[i][j];
                        }
                    }
                    if (sum <= k) maxSum = Math.max(maxSum, sum);
                }
            }
        }
    }

    return maxSum;
};

/**
 * -----------------------------------
 * Solution 2: Prefix Sum Rectangle
 * -----------------------------------
 * Time: O(m² * n²)
 *   - Still checks all rectangles (O(m² * n²)),
 *   - But computes each rectangle’s sum in O(1) using prefix sums.
 * Space: O(m*n)
 * 
 * Idea / Key Insight:
 * - Use prefix sums to make rectangle sum computation constant time.
 * - Avoid re-summing overlapping regions repeatedly.
 * 
 * Algorithm:
 * 1. Build a 2D prefix sum array:
 *    prefix[r][c] = sum of all elements in rectangle (0,0) to (r-1,c-1).
 * 2. For every rectangle (r1,c1) to (r2,c2):
 *    sum = prefix[r2][c2] - prefix[r1-1][c2] - prefix[r2][c1-1] + prefix[r1-1][c1-1]
 * 3. Update maxSum if sum ≤ k.
 * 
 * Why It Works:
 * - Prefix sums precompute cumulative sums so that each rectangle’s total can be queried in O(1).
 * 
 * Walkthrough:
 * matrix = [[1,0,1],[0,-2,3]], k = 2
 * prefix = [
 *   [1, 1, 2],
 *   [1,-1, 3]
 * ]
 * Rectangle (0,0)-(0,2) → prefix lookup → 2 ≤ k → maxSum = 2
 */
var maxSumSubmatrixPrefixSum = function(matrix, k) {
    const m = matrix.length, n = matrix[0].length;
    const prefix = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    let maxSum = -Infinity;

    // Build prefix sum (1-indexed for easier boundary handling)
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            prefix[i][j] =
                matrix[i - 1][j - 1] +
                prefix[i - 1][j] +
                prefix[i][j - 1] -
                prefix[i - 1][j - 1];
        }
    }

    // Iterate over all possible rectangles using prefix sums
    for (let r1 = 1; r1 <= m; r1++) {
        for (let c1 = 1; c1 <= n; c1++) {
            for (let r2 = r1; r2 <= m; r2++) {
                for (let c2 = c1; c2 <= n; c2++) {
                    const sum =
                        prefix[r2][c2] -
                        prefix[r1 - 1][c2] -
                        prefix[r2][c1 - 1] +
                        prefix[r1 - 1][c1 - 1];
                    if (sum <= k) maxSum = Math.max(maxSum, sum);
                }
            }
        }
    }

    return maxSum;
};

/**
 * --------------------------------------------
 * Solution 3: Column Compression + Max Subarray ≤ k (Optimized)
 * --------------------------------------------
 * Time: O(min(m,n)^2 * max(m,n) * log(max(m,n)))
 *   - Iterate over all column pairs (O(n²))
 *   - For each, compute row sums (O(m))
 *   - For each rowSum array, find max subarray ≤ k using binary search over prefix sums (O(m log m))
 * Space: O(max(m,n)) — for rowSum and prefix set.
 * 
 * Idea / Key Insight:
 * - Reduce the 2D matrix to multiple 1D “row sum” problems.
 * - Each 1D problem asks for the max subarray sum ≤ k.
 * - Use prefix sums and binary search to efficiently find valid subarrays.
 * 
 * Algorithm:
 * 1. Iterate over all pairs of columns (left, right).
 * 2. For each pair, compress the columns into a single rowSum array of length m:
 *    rowSum[i] = sum of elements in row i between columns [left, right].
 * 3. Use prefix sums over rowSum:
 *    - Maintain a sorted list `set` of prefix sums seen so far.
 *    - For each new prefix sum `currSum`, use binary search to find 
 *      the smallest prefix ≥ `currSum - k`.
 *    - This ensures subarray sum ≤ k and as large as possible.
 * 4. Insert `currSum` into `set` in sorted order.
 * 
 * Why It Works:
 * - Fixing (left, right) converts 2D → 1D (rows compressed).
 * - The problem becomes: find max subarray ≤ k, which can be done efficiently using prefix sums + binary search.
 * 
 * Walkthrough:
 * matrix = [[1,0,1],[0,-2,3]], k = 2
 * left=0, right=1 → rowSum = [1+0, 0+-2] = [1, -2]
 * currSum progression: 1, -1
 * valid subarrays ≤ k → maxSum = 2
 */
var maxSumSubmatrixOptimized = function(matrix, k) {
    const m = matrix.length, n = matrix[0].length;
    let maxSum = -Infinity;

    for (let left = 0; left < n; left++) {
        const rowSum = new Array(m).fill(0);

        for (let right = left; right < n; right++) {
            // Compress columns between 'left' and 'right' into row sums
            for (let i = 0; i < m; i++) rowSum[i] += matrix[i][right];

            // Use prefix sums with a sorted array (set) to find max subarray ≤ k
            let set = [0]; // prefix sums seen so far (sorted)
            let currSum = 0;

            for (let val of rowSum) {
                currSum += val;
                const target = currSum - k;
                const idx = lowerBound(set, target);

                // If a prefix >= currSum - k exists, check for valid subarray ≤ k
                if (idx < set.length) {
                    maxSum = Math.max(maxSum, currSum - set[idx]);
                }

                // Insert currSum into set in sorted order (manual insertion)
                const pos = lowerBound(set, currSum);
                set.splice(pos, 0, currSum);
            }
        }
    }

    return maxSum;

    // Binary search: find smallest index where arr[idx] >= target
    function lowerBound(arr, target) {
        let left = 0, right = arr.length;
        while (left < right) {
            const mid = Math.floor((left + right) / 2);
            if (arr[mid] < target) left = mid + 1;
            else right = mid;
        }
        return left;
    }
};

/**
 * ---------------------------------
 * Other Variants / Further Thoughts
 * ---------------------------------
 * - Balanced BST (TreeSet in Java):
 *   Achieves true O(log n) insert/search time for prefix sums.
 *
 * - Segment Tree / Binary Indexed Tree:
 *   Handles larger matrices efficiently (requires coordinate compression).
 *
 * - Kadane’s 2D Algorithm:
 *   Works if k is large (i.e., unbounded).
 *
 * - Space Optimization:
 *   The algorithm only requires O(rows) space for rowSum + O(rows) for prefix set.
 * 
 * --------------------------
 * Summary:
 * --------------------------
 * ✅ Brute Force → Simple but slow
 * ✅ Prefix Sum → Faster rectangle sum lookup
 * ✅ Column Compression (Optimized) → Best trade-off between speed and simplicity
 *
 * --------------------------
 * Notes:
 * --------------------------
 * - Brute Force guarantees correctness but very slow
 * - Prefix sum speeds up rectangle sum calculation
 * - Column Compression + BST variant is optimal for large matrices
 * - Key insight: max rectangle ≤ k reduces to multiple 1D max subarray ≤ k
 */
