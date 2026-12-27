# Bug Descriptions

## Bug 1 â€“ bug1.py
**Intended Behavior**: Return the last `n` items of a list in their original order.
**Issue Type**: Off-by-one / loop logic error.
**Notes**: `start` is computed as `len(items) - n - 1`, which includes one extra element when `n < len(items)` and causes a negative index (`-1`, wrapping to the end of the list) when `n == len(items)`.

## Bug 2 â€“ bug2.js
**Intended Behavior**: Calculate the cart total after subtracting the given percentage discount (even for discounts over 50%).
**Issue Type**: Logical error.
**Notes**: The function adds `discount` instead of subtracting it (`subtotal + discount`), and skips applying the discount entirely when `discountPercent > 50`.

## Bug 3 â€“ bug3.c
**Intended Behavior**: Sum all integers in an array and print the result.
**Issue Type**: Syntax error.
**Notes**: Missing semicolon at the end of `total += arr[i]` inside the `for` loop causes a compilation failure.

## Bug 4 â€“ bug4.py
**Intended Behavior**: Compute and return the average score for a list of student dictionaries, safely handling empty input.
**Issue Type**: Runtime exception (`ZeroDivisionError`).
**Notes**: When `students` is empty (`group_b = []`), `count` remains `0`, causing `total / count` to raise `ZeroDivisionError`.

## Bug 5 â€“ bug5.js
**Intended Behavior**: Sort an array of numeric scores in descending order and numerically add a bonus to a score.
**Issue Type**: Misuse of data types and standard library methods.
**Notes**: `Array.prototype.sort()` without a numeric comparator sorts numbers lexicographically as strings (`[9, 5, 42, 25, 100]`), and `addBonus("80", 10)` performs string concatenation (`"8010"`) instead of numeric addition (`90`).
