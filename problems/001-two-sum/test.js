const assert = require('node:assert');
const twoSumBruteForce = require('./brute-force');
const twoSumOptimal = require('./optimal');

const testCases = [
    {
        nums: [2, 7, 11, 15], target: 9, expected: [0, 1]},
    {
        nums: [3, 2, 4], target: 6, expected: [1, 2]},
    {
        nums: [3, 3], target: 6, expected: [0, 1]}
];
for (const { nums, target, expected } of testCases) {
    const resultBruteForce = twoSumBruteForce(nums, target);
    assert.deepStrictEqual(resultBruteForce, expected, `Brute Force failed for nums: ${nums}, target: ${target}`);
    const resultOptimal = twoSumOptimal(nums, target);
    assert.deepStrictEqual(resultOptimal, expected, `Optimal failed for nums: ${nums}, target: ${target}`);
}
console.log('All test cases passed');