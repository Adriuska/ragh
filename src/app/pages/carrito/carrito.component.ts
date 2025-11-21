import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
    selector: 'app-carrito',
    templateUrl: './carrito.component.html'
})
export class CarritoComponent implements OnInit {
    items: any[] = [];

    constructor(private cart: CartService) { }

    ngOnInit() {
        this.items = this.cart.getItems();
    }

    remove(index: number) { this.cart.remove(index); this.items = this.cart.getItems(); }
    checkout() { alert('Compra realizada (demo)'); this.cart.clear(); this.items = []; }
}
