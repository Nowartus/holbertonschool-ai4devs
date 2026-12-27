#!/usr/bin/python3
def get_last_n(items, n):
    """Return the last n elements from a list."""
    if n <= 0:
        return []
    result = []
    start = max(0, len(items) - n)
    for i in range(start, len(items)):
        result.append(items[i])
    return result


if __name__ == "__main__":
    nums = [1, 2, 3, 4, 5]
    assert get_last_n(nums, 3) == [3, 4, 5]
    assert get_last_n(nums, 5) == [1, 2, 3, 4, 5]
    assert get_last_n(nums, 0) == []
    print(get_last_n(nums, 3))
    print(get_last_n(nums, 5))
