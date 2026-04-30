import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { CartService } from '../services/cart'; 
import { Router, RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: any;
  profileImage: string | null = null; 
  cartItems: any[] = []; 

  constructor(
    private authService: AuthService, 
    private cartService: CartService, 
    private router: Router,
    private cdr: ChangeDetectorRef,
    private zone: NgZone
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getUser();
    
    if (!this.user) {
      this.router.navigate(['/login']);
    } else {
      this.cartItems = this.cartService.getItems();
      // Kan-akhdo l-image li deja f user object
      this.profileImage = this.user.imageUrl || null;
    }
  }

  onPhotoSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      
      reader.onload = (e: any) => {
        // Zone.run bach n-akdou belli Angular faye9
        this.zone.run(() => {
          const result = e.target.result;
          this.profileImage = result;
          
          // Update user object w storage
          if (this.user) {
            this.user.imageUrl = result;
            localStorage.setItem('user', JSON.stringify(this.user));
          }
          
          this.cdr.detectChanges();
        });
      };
      
      reader.readAsDataURL(file);
    }
  }

  // ✅ Daba logout() f blast'ha s-hi7a
  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
} // 👈 T-akdi men had l-9os l-khirr