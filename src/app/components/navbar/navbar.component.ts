import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router'; 
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart'; 

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  profileImage: string | null = null;
  cartCount: number = 0;

  constructor(
    private router: Router,
    private cartService: CartService 
  ) {}

  ngOnInit(): void {
    this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
    });
  }

  // ✅ 1. Khass darouri n-khdmu b "aura_user" kima f l-image d LocalStorage
  isLoggedIn(): boolean {
    return localStorage.getItem('aura_user') !== null;
  }

  // ✅ 2. Check Role (Mwa77ad m3a aura_user)
  isAdmin(): boolean {
    const userString = localStorage.getItem('aura_user');
    if (userString) {
      const user = JSON.parse(userString);
      return user.role === 'ADMIN'; 
    }
    return false;
  }

  // ✅ 3. Logout m9add (K-i-msa7 l-key s-hi7a)
  logout() {
    localStorage.removeItem('aura_user'); // Msa7 l-key li khddama
    this.router.navigate(['/login']); 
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
}