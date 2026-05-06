const fs = require('fs');
const path = require('path');
const Log = require('../logging_middleware/logger');

// Load token from authresponse.txt
const authPath = path.join(__dirname, '../authresponse.txt');
let TOKEN = '';
try {
    const authData = JSON.parse(fs.readFileSync(authPath, 'utf8'));
    TOKEN = authData.access_token;
} catch (e) {
    Log('backend', 'fatal', 'config', 'Failed to read authorization token from authresponse.txt');
    process.exit(1);
}

// Priority Weights
const WEIGHTS = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
};

// Priority Queue (Min-Heap) implementation
class MinHeap {
    constructor(maxSize) {
        this.heap = [];
        this.maxSize = maxSize;
    }

    // Helper to calculate priority score for comparison
    // We want a static comparable value. 
    // Higher weight is better. For same weight, newer timestamp is better.
    // Since it's a Min-Heap, we want to kick out the *lowest* priority item.
    // So smaller weight or older timestamp is "smaller" (lower priority).
    isSmaller(a, b) {
        if (WEIGHTS[a.Type] !== WEIGHTS[b.Type]) {
            return WEIGHTS[a.Type] < WEIGHTS[b.Type];
        }
        // If weights are equal, compare timestamps (newer is greater)
        return new Date(a.Timestamp).getTime() < new Date(b.Timestamp).getTime();
    }

    insert(item) {
        if (!WEIGHTS[item.Type]) return; // ignore invalid types

        if (this.heap.length < this.maxSize) {
            this.heap.push(item);
            this.bubbleUp(this.heap.length - 1);
        } else if (this.isSmaller(this.heap[0], item)) {
            // New item is greater than the smallest item in heap
            this.heap[0] = item;
            this.sinkDown(0);
        }
    }

    bubbleUp(index) {
        while (index > 0) {
            let parentIndex = Math.floor((index - 1) / 2);
            if (this.isSmaller(this.heap[index], this.heap[parentIndex])) {
                // Swap
                [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
                index = parentIndex;
            } else {
                break;
            }
        }
    }

    sinkDown(index) {
        let length = this.heap.length;
        while (true) {
            let leftChildIdx = 2 * index + 1;
            let rightChildIdx = 2 * index + 2;
            let swapIdx = null;

            if (leftChildIdx < length) {
                if (this.isSmaller(this.heap[leftChildIdx], this.heap[index])) {
                    swapIdx = leftChildIdx;
                }
            }

            if (rightChildIdx < length) {
                let currentSmallest = swapIdx === null ? index : swapIdx;
                if (this.isSmaller(this.heap[rightChildIdx], this.heap[currentSmallest])) {
                    swapIdx = rightChildIdx;
                }
            }

            if (swapIdx === null) break;

            [this.heap[index], this.heap[swapIdx]] = [this.heap[swapIdx], this.heap[index]];
            index = swapIdx;
        }
    }

    getTopItems() {
        // Return sorted (highest priority first)
        return [...this.heap].sort((a, b) => this.isSmaller(a, b) ? 1 : -1);
    }
}

async function fetchNotifications() {
    Log('backend', 'info', 'service', 'Fetching notifications from Test Server API');
    try {
        const response = await fetch('http://20.207.122.201/evaluation-service/notifications', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${TOKEN}`
            }
        });

        if (!response.ok) {
            Log('backend', 'error', 'service', `API responded with status: ${response.status}`);
            return [];
        }

        const data = await response.json();
        Log('backend', 'info', 'handler', `Successfully fetched ${data.notifications ? data.notifications.length : 0} notifications`);
        return data.notifications || [];
    } catch (e) {
        Log('backend', 'error', 'service', `Failed to fetch notifications: ${e.message}`);
        return [];
    }
}

async function main() {
    Log('backend', 'info', 'controller', 'Starting priority inbox calculation (Top 10)');
    const notifications = await fetchNotifications();

    if (notifications.length === 0) {
        console.log("No notifications found.");
        return;
    }

    const N = 10;
    const minHeap = new MinHeap(N);

    // Stream notifications through the heap to maintain top N efficiently
    for (const notif of notifications) {
        minHeap.insert(notif);
    }

    const topNotifications = minHeap.getTopItems();

    console.log(`\n--- TOP ${N} PRIORITY NOTIFICATIONS ---`);
    topNotifications.forEach((n, idx) => {
        console.log(`${idx + 1}. [${n.Type}] (${n.Timestamp}) ${n.Message} | ID: ${n.ID}`);
    });
    console.log('---------------------------------------\n');
    
    Log('backend', 'info', 'handler', `Calculated Top ${topNotifications.length} priority notifications`);
}

main();
