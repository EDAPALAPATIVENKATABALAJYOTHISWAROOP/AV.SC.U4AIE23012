import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

function getToken() {
  try {
    const authPath = path.join(process.cwd(), '../authresponse.txt');
    const authData = JSON.parse(fs.readFileSync(authPath, 'utf8'));
    return authData.access_token;
  } catch (e) {
    console.error("Failed to read token", e);
    return "";
  }
}

const WEIGHTS: any = {
    'Placement': 3,
    'Result': 2,
    'Event': 1
};

class MinHeap {
    heap: any[];
    maxSize: number;

    constructor(maxSize: number) {
        this.heap = [];
        this.maxSize = maxSize;
    }

    isSmaller(a: any, b: any) {
        if (WEIGHTS[a.Type] !== WEIGHTS[b.Type]) {
            return WEIGHTS[a.Type] < WEIGHTS[b.Type];
        }
        return new Date(a.Timestamp).getTime() < new Date(b.Timestamp).getTime();
    }

    insert(item: any) {
        if (!WEIGHTS[item.Type]) return;

        if (this.heap.length < this.maxSize) {
            this.heap.push(item);
            this.bubbleUp(this.heap.length - 1);
        } else if (this.isSmaller(this.heap[0], item)) {
            this.heap[0] = item;
            this.sinkDown(0);
        }
    }

    bubbleUp(index: number) {
        while (index > 0) {
            let parentIndex = Math.floor((index - 1) / 2);
            if (this.isSmaller(this.heap[index], this.heap[parentIndex])) {
                [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
                index = parentIndex;
            } else {
                break;
            }
        }
    }

    sinkDown(index: number) {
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
        return [...this.heap].sort((a, b) => this.isSmaller(a, b) ? 1 : -1);
    }
}

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const n = parseInt(searchParams.get('n') || '10');
    const token = getToken();

    try {
        const res = await fetch('http://20.207.122.201/evaluation-service/notifications', {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        
        if (!res.ok) return NextResponse.json({ error: 'Failed to fetch' }, { status: res.status });
        
        const data = await res.json();
        const notifications = data.notifications || [];
        
        const minHeap = new MinHeap(n);
        for (const notif of notifications) {
            minHeap.insert(notif);
        }
        
        return NextResponse.json({ notifications: minHeap.getTopItems() });
    } catch (error) {
        return NextResponse.json({ error: 'Server Error' }, { status: 500 });
    }
}
