#include <assert.h>
#include <stdio.h>

int sum_array(int *arr, int size) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total += arr[i];
    }
    return total;
}

int main(void) {
    int data[] = {2, 4, 6, 8};
    int res = sum_array(data, 4);
    assert(res == 20);
    printf("Sum = %d\n", res);
    return 0;
}
