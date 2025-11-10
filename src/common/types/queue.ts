export class Queue<T> {
    private items: T[] = [];

    enqueue(item: T): void {
        this.items.push(item); // Agrega al final
    }

    dequeue(): T | undefined {
        return this.items.shift(); // Saca del frente
    }

    isEmpty(): boolean {
        return this.items.length === 0;
    }

    peek(): T | undefined {
        return this.items[0]; // Mira el primero sin sacarlo
    }
}
