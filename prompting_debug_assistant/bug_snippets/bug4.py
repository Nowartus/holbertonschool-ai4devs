#!/usr/bin/python3
def average_scores(students):
    """Compute average score across all students."""
    total = 0
    count = 0
    for student in students:
        total += student["score"]
        count += 1
    return total / count


if __name__ == "__main__":
    group_a = [{"name": "Ali", "score": 85}, {"name": "Sara", "score": 95}]
    group_b = []
    print(average_scores(group_a))
    print(average_scores(group_b))
