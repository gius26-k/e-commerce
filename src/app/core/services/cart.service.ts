import { Injectable, computed, signal } from '@angular/core';

export interface CartLine {
  productId: string;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly linesState = signal<CartLine[]>([]);

  readonly lines = this.linesState.asReadonly();
  readonly itemCount = computed(() =>
    this.linesState().reduce((total, line) => total + line.quantity, 0),
  );

  addItem(productId: string): void {
    this.linesState.update((lines) => {
      const currentLine = lines.find((line) => line.productId === productId);
      return currentLine
        ? lines.map((line) =>
            line.productId === productId ? { ...line, quantity: line.quantity + 1 } : line,
          )
        : [...lines, { productId, quantity: 1 }];
    });
  }

  removeItem(productId: string): void {
    this.linesState.update((lines) => lines.filter((line) => line.productId !== productId));
  }
}
