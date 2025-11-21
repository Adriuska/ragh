import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html'
})
export class NavbarComponent {
    constructor(public cart: CartService) { }
    get cartCount() { return this.cart.getItems().length; }
}
