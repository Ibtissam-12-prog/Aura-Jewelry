// cart.component.ts
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-5 pt-5">
      <h2 class="gold-text">Mon Panier</h2>
      <div *ngFor="let item of items" class="card mb-3 p-3">
        <div class="d-flex justify-content-between align-items-center">
          <h5>{{ item.name }}</h5>
          <p class="fw-bold">{{ item.price }} DH</p>
        </div>
      </div>
      <div *ngIf="items.length === 0" class="text-center">
        <p>Votre panier est vide.</p>
      </div>
    </div>
  `
})
export class CartComponent implements OnInit {
  items: any[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.items = this.cartService.getItems(); // Khass t-zidi had l-fonction f CartService
  }
}