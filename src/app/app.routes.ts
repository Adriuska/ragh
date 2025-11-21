import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { Top5Component } from './pages/top5/top5.component';
import { QuienesSomosComponent } from './pages/quienes-somos/quienes-somos.component';
import { CarritoComponent } from './pages/carrito/carrito.component';

export const appRoutes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: 'productos', component: ProductosComponent },
    { path: 'top5', component: Top5Component },
    { path: 'quienes-somos', component: QuienesSomosComponent },
    { path: 'carrito', component: CarritoComponent },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: 'home' }
];
