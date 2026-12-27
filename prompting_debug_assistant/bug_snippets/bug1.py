#!/usr/bin/python3
def get_last_n(items, n):
    """Return the last n elements from a list."""
    if n <= 0:
        return []
    result = []
    start = len(items) - n - 1
    for i in range(start, len(items)):
        result.append(items[i])
    return result


if __name__ == "__main__":
    nums = [10, 20, 30, 40, 50]
    print(get_last_n(nums, 2))
    print(get_last_n(nums, 5))
