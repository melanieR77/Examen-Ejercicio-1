import { Component } from '@angular/core';
import { Product } from '../interfaces/product.interface';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html'
})
export class ProductsComponent {

  products: Product[] = [
    { id: 1, name: 'Carmicide Gotas', price: 120, image: 'https://via.placeholder.com/250' },
    { id: 2, name: 'Sorbicid Líquido', price: 150, image: 'https://via.placeholder.com/250' },
    { id: 3, name: 'Sorbicid Tabletas', price: 90, image: 'https://via.placeholder.com/250' },
    { id: 4, name: 'Sorbicid Suspensión', price: 130, image: 'https://via.placeholder.com/250' }
  ];
}