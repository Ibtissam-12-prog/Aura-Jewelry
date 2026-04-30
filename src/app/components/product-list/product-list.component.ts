import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { ProductService } from '../../services/product';// ✅ Zidi had l-import dyal l-service li k-i-connecta m3a l-backend

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductListComponent implements OnInit {
  
  // 1. Khall l-array khawi f l-lowel hit d-data t-ji men MySQL
  products: any[] = [];

  // 2. Injecter ProductService f l-constructor
  constructor(
    private cartService: CartService,
    private productService: ProductService 
  ) {}

  ngOnInit(): void {
    // 3. 3yet l-backend bach t-jib l-data
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        console.log('Products jayi men MySQL:', this.products);
      },
      error: (err) => {
        console.error('Mouchkil f l-backend:', err);
      }
    });
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert(`${product.name} ajouté au panier ! ✨`);
  }
}