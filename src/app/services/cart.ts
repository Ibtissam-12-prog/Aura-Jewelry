import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: any[] = [];
  
  // Had l-BehaviorSubject houwa li k-i-khalli l-navbar t-fye9 melli k-t-cliqui 3la ajouter
  private cartCount = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCount.asObservable();

  constructor() {
    // Bach ila derti refresh l-page, l-panier ma-i-wellich 0
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cartItems = JSON.parse(savedCart);
      this.cartCount.next(this.cartItems.length);
    }
  }

  addToCart(product: any) {
    this.cartItems.push(product);
    // Update raqm jdid w sifto l l-navbar
    this.cartCount.next(this.cartItems.length);
    // Sauvegarder f localStorage bach ma-i-mchich
    localStorage.setItem('cart', JSON.stringify(this.cartItems));
  }

  getCartCount() {
    return this.cartItems.length;
  }
  getItems() {
  return this.cartItems;
}
}