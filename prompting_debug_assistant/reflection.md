# Reflection on AI-Assisted Debugging

## Introduction
In this project, I created five intentionally flawed programs across Python, JavaScript, and C (`bug1.py` through `bug5.js`) covering syntax, off-by-one, logical, runtime, and type-misuse errors. I then used an AI assistant to diagnose each snippet, applied its recommendations in `bug_fixes/`, and verified every patch with concrete tests. The goal was to evaluate how reliable and efficient AI-assisted debugging is in a realistic workflow.

## AI Strengths
The AI performed fastest and most accurately on localized syntax and standard library bugs. For `bug3.c`, it immediately diagnosed the missing semicolon on `total += arr[i]` and suggested adding `;`, which compiled cleanly with `-Wall -Wextra -Werror`. It also handled `bug4.py` (`ZeroDivisionError`) and `bug5.js` well, explaining why `Array.prototype.sort()` compares numbers lexicographically and recommending `copy.sort((a, b) => b - a);` alongside `Number(score) + Number(bonus)`. In my debug log, the AI summarized `bug1.py` clearly: `"start = len(items) - n - 1 has an off-by-one error."` Overall, having instant explanations and candidate fixes accelerated initial triage significantly compared to reading documentation from scratch.

## AI Weaknesses
The hardest bugs for the AI were intent-driven logic issues and boundary cases without explicit specifications. In `bug2.js`, the AI spotted that `subtotal + discount` added instead of subtracted and flagged the `discountPercent > 50` check, yet it initially assumed valid inputs without considering negative or over-100 percentages. Similarly, in `bug1.py`, proposing `len(items) - n` fixed `n = 2` and `n = 5`, but left an unhandled negative index if `n > len(items)` were passed. Therefore, my trust level in AI suggestions remained moderate: high for syntax and API rules, but cautious for business logic and edge cases.

## Human Role
Human judgment was essential to turn plausible AI patches into safe code. After reviewing the log, I manually adjusted `bug1_fixed.py` from `len(items) - n` to `start = max(0, len(items) - n)` and added `assert` checks. In `bug2_fixed.js`, I added `Math.min(Math.max(discountPercent, 0), 100)` clamping before computing the discount. I also wrote automated assertions in Python, C, and JavaScript to prove each fix matched the intended behavior documented in `bug_descriptions.md`. Without human verification, subtle edge-case failures would have slipped into production.

## Conclusion
Overall, AI made the debugging process noticeably faster by pinpointing root causes within seconds and proposing clean starting fixes. However, it acts best as a fast collaborator rather than an autonomous fixer. In real-world workflows, developers must still define intended behavior, guard boundary conditions, and verify every AI-generated diff with reproducible tests before merging.
