# AI Debug Log

## Bug 1 - bug1.py
**Prompt Used:** "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis:** `start = len(items) - n - 1` has an off-by-one error. When `n = 2` on a 5-element list, `start` becomes `2` instead of `3`, returning 3 elements (`[30, 40, 50]`) instead of 2. When `n = 5`, `start` becomes `-1`, so `range(-1, 5)` accesses `items[-1]` first and returns `[50, 10, 20, 30, 40, 50]`.
**Suggested Fix:** Compute `start = max(0, len(items) - n)` and iterate `for i in range(start, len(items)):`, or return `items[-n:]` directly.
**Alternative Fixes Tested:** Tested both `start = max(0, len(items) - n)` in the loop and `return items[-n:] if n > 0 else []` with `n = 0, 2, 5, 10`.
**Result:** Both fixes return `[40, 50]` for `n = 2` and `[10, 20, 30, 40, 50]` for `n = 5`. Kept `start = max(0, len(items) - n)` to preserve the loop structure.

## Bug 2 - bug2.js
**Prompt Used:** "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis:** Two logical errors exist in `calculateDiscountedTotal`: first, `return subtotal + discount;` adds the discount instead of subtracting it (`110` instead of `90` for a 10% discount on `100`). Second, `if (discountPercent > 50) return subtotal;` skips applying valid discounts over 50%.
**Suggested Fix:** Remove the `if (discountPercent > 50)` early return (or clamp `discountPercent` to `0..100`) and change the return expression to `return subtotal - discount;`.
**Alternative Fixes Tested:** Tested `subtotal * (1 - discountPercent / 100)` with clamping `Math.min(Math.max(discountPercent, 0), 100)` against `subtotal - discount`.
**Result:** Fix works as expected: `calculateDiscountedTotal([20, 30, 50], 10)` returns `90` and `calculateDiscountedTotal([20, 30, 50], 60)` returns `40`.

## Bug 3 - bug3.c
**Prompt Used:** "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?" (Compiler error: `error: expected ';' before '}' token` at line 7).
**AI Diagnosis:** Line 6 (`total += arr[i]`) is missing a terminating semicolon `;`, causing `gcc` compilation to fail with `expected ';' before '}' token`.
**Suggested Fix:** Add the missing semicolon: `total += arr[i];`.
**Alternative Fixes Tested:** None (single-token syntax error).
**Result:** Compiled cleanly with `gcc -Wall -Wextra -Werror` and printed `Sum = 20`.

## Bug 4 - bug4.py
**Prompt Used:** "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?" (Traceback: `ZeroDivisionError: division by zero` in `average_scores` at `return total / count`).
**AI Diagnosis:** When `students` is an empty list (`group_b = []`), the loop never executes, leaving `count = 0`. Dividing `total / count` raises `ZeroDivisionError: division by zero`.
**Suggested Fix:** Add an early guard `if not students: return 0.0` (or `if count == 0: return 0`) before performing the division.
**Alternative Fixes Tested:** Tested returning `0.0` on empty input versus wrapping the division in `try ... except ZeroDivisionError: return 0.0`.
**Result:** Both fixes prevent the crash; the explicit `if not students: return 0.0` guard works cleanly and prints `90.0` for `group_a` and `0.0` for `group_b`.

## Bug 5 - bug5.js
**Prompt Used:** "This code throws an error / doesn't behave as expected. Can you identify and explain the issue and how to fix it?"
**AI Diagnosis:** Two type/API misuses: `Array.prototype.sort()` without a compare function sorts elements as UTF-16 strings (`[100, 25, 42, 5, 9]` reversed to `[9, 5, 42, 25, 100]`), and `addBonus("80", 10)` concatenates a string and number into `"8010"` instead of adding numerically.
**Suggested Fix:** Pass a numeric comparator `copy.sort((a, b) => b - a);` (removing `.reverse()`) and convert inputs in `addBonus` using `Number(score) + Number(bonus)`.
**Alternative Fixes Tested:** Tested `copy.sort((a, b) => a - b).reverse()` vs `copy.sort((a, b) => b - a)`, and `parseFloat(score)` vs `Number(score)`.
**Result:** Fix works as expected: `sortScoresDescending([100, 25, 9, 42, 5])` returns `[100, 42, 25, 9, 5]` and `addBonus("80", 10)` returns `90`.
