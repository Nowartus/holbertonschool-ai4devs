#!/usr/bin/python3
def average_scores(students):
    """Compute average score across all students."""
    if not students:
        return 0.0
    total = 0
    count = 0
    for student in students:
        total += student["score"]
        count += 1
    return total / count


if __name__ == "__main__":
    group_a = [{"name": "Ali", "score": 85}, {"name": "Sara", "score": 95}]
    group_b = []
    assert average_scores(group_a) == 90.0
    assert average_scores(group_b) == 0.0
    print(average_scores(group_a))
    print(average_scores(group_b))
