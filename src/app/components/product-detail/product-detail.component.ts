import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService, Product } from '../../services/product';
import { ReviewListComponent } from '../review-list/review-list.component';

// Mock AuthService - Replace with your actual AuthService import
// import { AuthService } from '../../services/auth.service';
class MockAuthService {
  isLoggedIn(): boolean {
    // TODO: Replace with actual auth logic
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, ReviewListComponent],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  private authService = new MockAuthService();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.productService.getProductById(id).subscribe({
        next: (data: Product) => this.product = data,
        error: (err: any) => console.error('Error fetching product:', err)
      });
    }
  }

  /**
   * Add product to cart with authentication guard
   * - If user is logged in: Show alert 'Product added to cart' and stay on page
   * - If user is NOT logged in: Redirect to /login
   */
  // ✅ Khalliha t-aqbal ghir product wa7ed
addToCart(product: Product) {
  if (this.authService.isLoggedIn()) {
    console.log('Produit ajouté:', product);
    alert(product.name + ' ajouté au panier !');
  } else {
    this.router.navigate(['/login']);
  }
}
}