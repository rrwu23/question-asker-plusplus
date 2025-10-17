

def _sift_down(a, start, end, i):
    """
    Sift element at index i down the binary heap in a[start:end].
    'Hole' method: lift larger child up until correct spot for x is found.
    """
    n = end - start
    x = a[start + i]
    idx = i
    while True:
        left = 2*idx + 1
        if left >= n:
            break
        right = left + 1
        child = left
        if right < n and a[start + right] > a[start + left]:
            child = right
        if a[start + child] <= x:
            break
        a[start + idx] = a[start + child]
        idx = child
    a[start + idx] = x

def _heapify(a, start, end):
    n = end - start
    for i in range((n - 2)//2, -1, -1):
        _sift_down(a, start, end, i)

def heap_sort_fast(arr):
    a = list(arr)
    n = len(a)
    if n < 2:
        return a
    start, end = 0, n
    _heapify(a, start, end)                 # O(n) build
    for heap_end in range(end - 1, start, -1):
        a[start], a[heap_end] = a[heap_end], a[start]
        _sift_down(a, start, heap_end, 0)    # O(log n) per extraction
    # Optional micro-polish (nearly free, helps small inversions)
    for i in range(1, n):
        x = a[i]
        j = i - 1
        if x >= a[j]:
            continue
        while j >= 0 and a[j] > x:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = x
    return a

arr = [ i-100_000_000 for i in range(1, 100_000)]
print(heap_sort_fast(arr))