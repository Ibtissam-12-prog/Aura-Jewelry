import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router'; 
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart'; // ✅ T-akdi men had l-path

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  profileImage: string | null = null;
  cartCount: number = 0; // Hada houwa li ghadi i-t-zad f l-badge

  constructor(
    private router: Router,
    private cartService: CartService 
  ) {}

  ngOnInit(): void {
    // Subscribe bach l-navbar t-fye9 melli l-panier i-t-zad
    this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
    });
  }

  isLoggedIn(): boolean {
    return localStorage.getItem('user') !== null;
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.profileImage = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']); 
  }
}