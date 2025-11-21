import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {
    private items: any[] = [];
    add(item: any) { this.items.push(item); }
    getItems() { return this.items; }
    remove(index: number) { this.items.splice(index, 1); }
    clear() { this.items = []; }
}
