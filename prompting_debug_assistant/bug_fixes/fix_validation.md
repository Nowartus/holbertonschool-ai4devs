# Fix Validation

## Bug 1 - bug1_fixed.py
- **Input**: `[1, 2, 3, 4, 5]`, `n = 3` and `n = 5`
- **Expected Output**: `[3, 4, 5]` and `[1, 2, 3, 4, 5]`
- **Actual Output**: `[3, 4, 5]` and `[1, 2, 3, 4, 5]` (PASS - assertions succeeded)

## Bug 2 - bug2_fixed.js
- **Input**: `prices = [20, 30, 50]`, `discountPercent = 10` and `60`
- **Expected Output**: `Total: 90` and `VIP Total: 40`
- **Actual Output**: `Total: 90` and `VIP Total: 40` (PASS - added clamping to 0..100 beyond AI's basic subtraction fix)

## Bug 3 - bug3_fixed.c
- **Input**: `data = {2, 4, 6, 8}`, `size = 4`
- **Expected Output**: `Sum = 20`
- **Actual Output**: `Sum = 20` (PASS - compiled cleanly with `gcc -Wall -Wextra -Werror` and assertion passed)

## Bug 4 - bug4_fixed.py
- **Input**: `group_a = [{"name": "Ali", "score": 85}, {"name": "Sara", "score": 95}]`, `group_b = []`
- **Expected Output**: `90.0` and `0.0`
- **Actual Output**: `90.0` and `0.0` (PASS - assertions succeeded without `ZeroDivisionError`)

## Bug 5 - bug5_fixed.js
- **Input**: `rawScores = [100, 25, 9, 42, 5]`, `addBonus("80", 10)`
- **Expected Output**: `Sorted: [ 100, 42, 25, 9, 5 ]` and `With bonus: 90`
- **Actual Output**: `Sorted: [ 100, 42, 25, 9, 5 ]` and `With bonus: 90` (PASS - numeric comparator and `Number()` conversion verified)
