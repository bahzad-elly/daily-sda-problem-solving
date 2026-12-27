# 0001. Two Sum

## Problem Summary
Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. Each input has exactly one valid solution, and the same element cannot be used twice.

## Approaches

### 1. Brute Force (brute-force.js)
* Check every pair (i, j) with j > i until nums[i] + nums[j] === target.
* Time Complexity: $O(n^2)$
* Space Complexity: $O(1)$

### 2. Hash Map (optimal.js)
* Store each visited number and its index in a Map.
* For each element, check if target - nums[i] already exists in the map.
* Time Complexity: $O(n)$
* Space Complexity: $O(n)$

## Edge Cases Considered
* Duplicate values summing to target (e.g., nums = [3, 3], target = 6 -> [0, 1]).
* Negative numbers and negative targets.
* Unsorted arrays where the answer is not at the beginning.