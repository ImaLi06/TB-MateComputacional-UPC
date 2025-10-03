export class PriorityQueue<T> {
  private heap: { priority: number; value: T }[] = [];

  private parent(i: number) { return Math.floor((i - 1) / 2); }
  private left(i: number) { return 2 * i + 1; }
  private right(i: number) { return 2 * i + 2; }

  private swap(i: number, j: number) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  push(priority: number, value: T) {
    this.heap.push({ priority, value });
    this.heapifyUp();
  }

  pop(): T{
    this.swap(0, this.heap.length - 1);
    const item = this.heap.pop();
    this.heapifyDown();
    return item!.value;
  }

  private heapifyUp() {
    let i = this.heap.length - 1;
    while (i > 0 && this.heap[this.parent(i)].priority > this.heap[i].priority) {
      this.swap(i, this.parent(i));
      i = this.parent(i);
    }
  }

  private heapifyDown() {
    let i = 0;
    while (this.left(i) < this.heap.length) {
      let smallest = this.left(i);
      if (
        this.right(i) < this.heap.length &&
        this.heap[this.right(i)].priority < this.heap[smallest].priority
      ) {
        smallest = this.right(i);
      }
      if (this.heap[i].priority <= this.heap[smallest].priority) break;
      this.swap(i, smallest);
      i = smallest;
    }
  }

  isEmpty() {
    return this.heap.length === 0;
  }
}