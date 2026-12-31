# Bug Reports

## Bug Report - bug1.py
- **File Name**: `bug1.py` (fixed in `bug_fixes/bug1_fixed.py`)
- **Summary**: Off-by-one error when retrieving the last `n` elements of a list.
- **Root Cause**: `start = len(items) - n - 1` subtracted an extra index, returning `n + 1` elements when `n < len(items)` and wrapping around with `-1` when `n == len(items)`.
- **Resolution**:
  - **AI Suggestion**: Replace `len(items) - n - 1` with `len(items) - n` (or `items[-n:]`).
  - **Manual Edit**: Used `start = max(0, len(items) - n)` to also handle `n > len(items)` safely, and added `assert` test cases.
  - **Before**: `start = len(items) - n - 1`
  - **After**: `start = max(0, len(items) - n)`
- **Lesson Learned**: Always test boundary values such as `n = 0`, `n == len(items)`, and `n > len(items)`.

## Bug Report - bug2.js
- **File Name**: `bug2.js` (fixed in `bug_fixes/bug2_fixed.js`)
- **Summary**: Logical errors in discount calculation causing totals to increase and large discounts to be ignored.
- **Root Cause**: The function returned `subtotal + discount` instead of subtracting the discount, and had an early `if (discountPercent > 50) return subtotal;` branch that bypassed discounts over 50%.
- **Resolution**:
  - **AI Suggestion**: Remove the `discountPercent > 50` bypass and change `subtotal + discount` to `subtotal - discount`.
  - **Manual Edit**: Added `Math.min(Math.max(discountPercent, 0), 100)` clamping so invalid negative or >100% inputs stay bounded, plus runtime validation checks.
  - **Before**: `if (discountPercent > 50) { return subtotal; } return subtotal + discount;`
  - **After**: `const clamped = Math.min(Math.max(discountPercent, 0), 100); return subtotal - (subtotal * clamped) / 100;`
- **Lesson Learned**: Verify arithmetic formulas against simple hand-calculated examples (e.g., 10% off 100 = 90) and check all conditional branches.

## Bug Report - bug3.c
- **File Name**: `bug3.c` (fixed in `bug_fixes/bug3_fixed.c`)
- **Summary**: Compilation failure due to a missing semicolon in a C loop body.
- **Root Cause**: `total += arr[i]` lacked a terminating `;`, causing `gcc` to emit `error: expected ';' before '}' token`.
- **Resolution**:
  - **AI Suggestion**: Add `;` at the end of `total += arr[i];`.
  - **Manual Edit**: Compiled with `-Wall -Wextra -Werror` and added an `assert(res == 20)` check in `main`.
  - **Before**: `total += arr[i]`
  - **After**: `total += arr[i];`
- **Lesson Learned**: Compile C code frequently with strict warning flags (`-Wall -Wextra -Werror`) to catch syntax issues immediately.

## Bug Report - bug4.py
- **File Name**: `bug4.py` (fixed in `bug_fixes/bug4_fixed.py`)
- **Summary**: Unhandled `ZeroDivisionError` when computing the average score of an empty list of students.
- **Root Cause**: When `students` is empty, `count` stays `0`, so `return total / count` raises a runtime `ZeroDivisionError`.
- **Resolution**:
  - **AI Suggestion**: Guard against `count == 0` before dividing (or return `0.0` if `students` is empty).
  - **Manual Edit**: Added an explicit early return `if not students: return 0.0` at the top of `average_scores` and verified with `assert` statements.
  - **Before**: `return total / count` (with no empty-input check)
  - **After**: `if not students: return 0.0` before the loop and division.
- **Lesson Learned**: Always guard division operations and aggregation functions against empty collections.

## Bug Report - bug5.js
- **File Name**: `bug5.js` (fixed in `bug_fixes/bug5_fixed.js`)
- **Summary**: Lexicographical sorting of numbers and unintended string concatenation during addition.
- **Root Cause**: `Array.prototype.sort()` without a comparator sorts elements as strings (`[9, 5, 42, 25, 100]` after `.reverse()`), and `addBonus("80", 10)` uses `+` with a string operand, yielding `"8010"`.
- **Resolution**:
  - **AI Suggestion**: Use numeric comparator `(a, b) => b - a` in `.sort()` and convert operands with `Number(...)`.
  - **Manual Edit**: Removed the redundant `.reverse()` call after switching to `(a, b) => b - a` and added verification assertions throwing on wrong results.
  - **Before**: `copy.sort(); copy.reverse();` and `return score + bonus;`
  - **After**: `copy.sort((a, b) => b - a);` and `return Number(score) + Number(bonus);`
- **Lesson Learned**: Never rely on JavaScript's default `.sort()` for numbers, and explicitly coerce external string inputs before arithmetic.
