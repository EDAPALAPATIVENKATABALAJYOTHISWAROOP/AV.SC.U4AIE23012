# Notification System Design

## Stage 1

### Approach
The primary objective of Stage 1 is to extract the top `n` most important notifications from a high-volume stream. Priority is derived using a combination of **Type Weight** and **Recency**, while ensuring that the algorithm is scalable and performs optimally as new notifications continuously arrive.

### Priority Algorithm
Priority is determined strictly by a static two-level sorting hierarchy:
1. **Primary Key (Type Weight):** We assign static weights to the notification types as follows: `Placement (3) > Result (2) > Event (1)`. Higher weight represents higher priority.
2. **Secondary Key (Recency):** In the event of a tie (e.g., comparing two `Placement` notifications), we use the precise `Timestamp` provided by the API. Newer timestamps have higher priority.

By using the raw timestamp instead of a decaying dynamic function like `1 / (1 + minutes)`, the assigned "priority value" for any single notification never changes as time passes. This is a critical mathematical property that enables $O(\log n)$ scalability.

### Data Structures Used
We use a **Min-Heap (Priority Queue)** of size `n` to maintain the top notifications.

### Scalability (Maintaining Top-N Efficiently)
As a constant stream of new notifications arrives:
- If the heap is not full (size < `n`), the notification is added to the heap in $O(\log n)$ time.
- If the heap is full, the new notification is compared with the **minimum element in the heap** (the root of the Min-Heap, accessible in $O(1)$ time).
- If the new notification has a *higher* priority than the root, we remove the root and insert the new notification, restoring the heap property in $O(\log n)$ time.
- If it has a lower priority, it is discarded in $O(1)$ time.

**Time Complexity:** $O(K \log n)$, where $K$ is the total number of notifications.
**Space Complexity:** $O(n)$, since we only store the top `n` elements in memory.

### Trade-offs
- **Min-Heap vs Sorting everything:** Sorting the entire array of $K$ notifications would cost $O(K \log K)$ time. The Min-Heap restricts the sort to the required `n` subset, significantly improving efficiency ($O(K \log n)$) when $n \ll K$.
- **Min-Heap vs Max-Heap:** To find the top `n` largest/highest priority elements, a Min-Heap is ideal because we want to quickly identify and evict the *smallest* element among the current top `n` when a better candidate arrives. A Max-Heap would require us to search all leaves to find the smallest element to evict.
