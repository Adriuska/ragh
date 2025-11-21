import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-top5',
    templateUrl: './top5.component.html'
})
export class Top5Component implements OnInit {
    productos: any[] = [];

    constructor(private http: HttpClient) { }

    ngOnInit(): void {
        this.http.get<any[]>('/assets/productos.json').subscribe(data => this.productos = data.slice(0, 5));
    }
}
