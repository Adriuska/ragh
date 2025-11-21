import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
    selector: 'app-productos',
    templateUrl: './productos.component.html'
})
export class ProductosComponent implements OnInit {
    productos: any[] = [];

    constructor(private productService: ProductService, private cart: CartService) { }

    ngOnInit(): void {
        this.productService.getAll().subscribe(data => this.productos = data);
    }

    addToCart(product: any) {
        this.cart.add(product);
        alert(`Añadido al carrito: ${product.nombre}`);
    }
}
