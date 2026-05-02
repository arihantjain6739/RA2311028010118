import type { RawNotification, ScoredNotification } from '../types';


const TYPE_WEIGHTS: Record<string, number> = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

const SCORE_MULTIPLIER = 10_000_000_000_000; // 10^13


function computeScore(n: RawNotification): number {
  const typeWeight = TYPE_WEIGHTS[n.Type] ?? 0;

  let timestampMs = 0;
  try {
    const iso = n.Timestamp?.replace(' ', 'T') ?? '';
    const parsed = new Date(iso).getTime();
    timestampMs = Number.isFinite(parsed) ? parsed : 0;
  } catch {
    timestampMs = 0;
  }

  return typeWeight * SCORE_MULTIPLIER + timestampMs;
}


class MinHeap {
  private readonly data: ScoredNotification[] = [];

  constructor(private readonly capacity: number) {}

  get size(): number {
    return this.data.length;
  }

  push(item: ScoredNotification): void {
    if (this.data.length < this.capacity) {
      this.data.push(item);
      this.bubbleUp(this.data.length - 1);
    } else if (this.data.length > 0 && item.priorityScore > this.data[0].priorityScore) {
      this.data[0] = item;
      this.sinkDown(0);
    }
  }

  toSortedArray(): ScoredNotification[] {
    return [...this.data].sort((a, b) => b.priorityScore - a.priorityScore);
  }


  private bubbleUp(index: number): void {
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (this.data[parent].priorityScore <= this.data[index].priorityScore) break;
      this.swap(parent, index);
      index = parent;
    }
  }

  private sinkDown(index: number): void {
    const n = this.data.length;
    for (;;) {
      let smallest = index;
      const left = 2 * index + 1;
      const right = 2 * index + 2;

      if (left < n && this.data[left].priorityScore < this.data[smallest].priorityScore) {
        smallest = left;
      }
      if (right < n && this.data[right].priorityScore < this.data[smallest].priorityScore) {
        smallest = right;
      }

      if (smallest === index) break;
      this.swap(smallest, index);
      index = smallest;
    }
  }

  private swap(i: number, j: number): void {
    const tmp = this.data[i];
    this.data[i] = this.data[j];
    this.data[j] = tmp;
  }
}


export function selectTopN(
  notifications: RawNotification[],
  n = 10,
): ScoredNotification[] {
  const heap = new MinHeap(Math.max(1, n));

  for (const notification of notifications) {
    const scored: ScoredNotification = {
      ...notification,
      priorityScore: computeScore(notification),
    };
    heap.push(scored);
  }

  return heap.toSortedArray();
}

export function createLiveHeap(capacity: number): {
  push: (n: RawNotification) => void;
  toSortedArray: () => ScoredNotification[];
  size: () => number;
} {
  const heap = new MinHeap(capacity);
  return {
    push(n: RawNotification): void {
      heap.push({ ...n, priorityScore: computeScore(n) });
    },
    toSortedArray(): ScoredNotification[] {
      return heap.toSortedArray();
    },
    size(): number {
      return heap.size;
    },
  };
}

export { computeScore };
