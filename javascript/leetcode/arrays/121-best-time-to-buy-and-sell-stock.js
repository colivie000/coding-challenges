/**
 * Platform: LeetCode
 * Problem: Best Time to Buy and Sell Stock (#121)
 * Difficulty: Easy
 * Category: Arrays
 * Language: JavaScript
 * 
 * Problem Statement:
 * You are given an array 'prices' where prices[i] is the stock price on the i-th day.
 * You want to maximize your profit by choosing a single day to buy and a later day to sell.
 * 
 * Return the maximum profit you can achieve from this transaction. 
 * If no profit is possible, return 0.
 * 
 * Example:
 * Input: [7,1,5,3,6,4]
 * Output: 5
 * Explanation: Buy on day 2 (price = 1) and sell on day 5 (price = 6).
 */

/**
 * -----------------------
 * Solution 1: Brute Force
 * -----------------------
 * Time: O(n^2) → Check all pairs of buy/sell days
 * Space: O(1) → Constant extra space
 * 
 * Algorithm:
 * - Initialize maxProfit = 0
 * - For each day i (buy day):
 *     - For each day j > i (sell day):
 *         - Compute profit = prices[j] - prices[i]
 *         - Update maxProfit if profit > maxProfit
 * - Return maxProfit
 * 
 * Walkthrough:
 * prices = [7,1,5,3,6,4]
 * i=1 (price=1), j=4 (price=6) → profit = 5
 * maxProfit = 5
 * 
 * Why it works:
 * - Checks all possible buy/sell pairs to guarantee the maximum profit.
 */
 var maxProfitBruteForce = function(prices) {
    let maxProfit = 0;
    for (let i = 0; i < prices.length; i++) {
        for (let j = i + 1; j < prices.length; j++) {
            maxProfit = Math.max(maxProfit, prices[j] - prices[i]);
        }
    }
    return maxProfit;
};

/**
 * -----------------------------
 * Solution 2: Optimal Single Pass
 * -----------------------------
 * Time: O(n) → One pass through prices
 * Space: O(1) → Constant extra space
 * 
 * Algorithm:
 * - Initialize minPrice = Infinity, maxProfit = 0
 * - For each price in prices:
 *     - Update minPrice = min(minPrice, price)
 *     - Compute potential profit = price - minPrice
 *     - Update maxProfit = max(maxProfit, potential profit)
 * - Return maxProfit
 * 
 * Walkthrough:
 * prices = [7,1,5,3,6,4]
 * minPrice = 1
 * maxProfit = max(0, 5-1) = 4 → then max(4, 6-1) = 5
 * 
 * Why it works:
 * - Tracks the lowest buy price so far and computes the best possible sell profit at each step.
 * - Greedy approach guarantees maximum profit with a single pass.
 */
var maxProfitOptimal = function(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;

    for (let price of prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }

    return maxProfit;
};

/**
 * -----------------------------
 * Solution 3: Kadane's Algorithm Variant
 * -----------------------------
 * Time: O(n) → Single pass treating daily profit differences as an array
 * Space: O(1) → Constant extra space
 * 
 * Algorithm:
 * - Transform prices array into daily changes: diff[i] = prices[i+1] - prices[i]
 * - Use Kadane's algorithm to find the maximum subarray sum (max profit)
 * - Return max(0, max subarray sum)
 * 
 * Walkthrough:
 * prices = [7,1,5,3,6,4]
 * diffs = [-6,4,-2,3,-2]
 * max subarray sum = 5 → max profit
 * 
 * Why it works:
 * - Maximum subarray sum over daily changes corresponds to the optimal buy/sell interval.
 * - Equivalent to tracking min price and max profit, but viewed as "profit differences" array.
 */
var maxProfitKadane = function(prices) {
    let maxCurrent = 0, maxSoFar = 0;
    for (let i = 1; i < prices.length; i++) {
        maxCurrent = Math.max(0, maxCurrent + prices[i] - prices[i-1]);
        maxSoFar = Math.max(maxSoFar, maxCurrent);
    }
    return maxSoFar;
};

/**
 * -----------------------
 * Test Cases
 * -----------------------
 */
function runTests() {
    const tests = [
        { input: [7,1,5,3,6,4], expected: 5 },
        { input: [7,6,4,3,1], expected: 0 },
        { input: [1,2,3,4,5], expected: 4 },
        { input: [2,4,1], expected: 2 }
    ];

    for (const { input, expected } of tests) {
        console.log(`Prices: ${input}`);
        console.log(`  Brute-Force: ${maxProfitBruteForce(input)}, Expected: ${expected}`);
        console.log(`  Optimal:     ${maxProfitOptimal(input)}, Expected: ${expected}`);
        console.log(`  Kadane:      ${maxProfitKadane(input)}, Expected: ${expected}`);
        console.log('-----------------------------------');
    }
}

runTests();

/*
 * Notes:
 * - Brute Force: O(n^2) time, simple but slow
 * - Optimal: O(n) time, O(1) space, greedy min tracking
 * - Kadane's Variant: O(n) time, O(1) space, interprets prices as differences array
 * - Key insight: maximize difference between sell and buy prices
 * - This problem is a classic example of greedy and dynamic programming patterns
 */
