import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms'; 
import { AuthService } from '../services/auth.service'; 
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  isLoginView: boolean = true;

  loginData = {
    email: '', 
    password: ''
  };

  registerData = {
    fullname: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  constructor(private authService: AuthService, private router: Router) {}

  // 1. Fonction dial Register (Inscription)
  onRegister() {
    if (this.registerData.password !== this.registerData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }

    const dataToSubmit = {
      fullname: this.registerData.fullname,
      email: this.registerData.email,
      password: this.registerData.password
    };

    this.authService.register(dataToSubmit).subscribe({
      next: (response) => {
        alert('Inscription réussie ! Bienvenue chez AURA.');
        this.toggleView(true); 
      },
      error: (err) => {
        alert("Erreur lors de l'inscription. L'email est peut-être déjà utilisé.");
      }
    });
  }

  // 2. Fonction dial Login (Connexion) - UPDATED ✅
  onLogin() {
    this.authService.login(this.loginData).subscribe({
      next: (response) => {
        // --- HADOU HOUMA L-OSTATAT L-JDAD ---
        // 1. K-n-khbiw l-user f localstorage (k-n-7wlo l-JSON l-String)
        localStorage.setItem('user', JSON.stringify(response));
        
        alert('Connexion réussie !');
        
        // 2. K-n-siftoh l-page dial profile
        this.router.navigate(['/profile']); 
      },
      error: (err) => {
        alert('Email ou mot de passe incorrect.');
      }
    });
  }

  // 3. Switcher bin Login w Register
  toggleView(isLogin: boolean) {
    this.isLoginView = isLogin;
    if (isLogin) {
      this.registerData = { fullname: '', email: '', password: '', confirmPassword: '' };
    } else {
      this.loginData = { email: '', password: '' };
    }
  }
}