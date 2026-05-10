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
  selectedRole: string = 'USER'; // ✅ Default: User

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

  // ✅ Fonction bach n-khtaro l-Role men l-boutonat l-fou9
  setRole(role: string) {
    this.selectedRole = role;
  }

  onRegister() {
    if (this.registerData.password !== this.registerData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }

    const dataToSubmit = {
      fullname: this.registerData.fullname,
      email: this.registerData.email,
      password: this.registerData.password,
      role: 'USER' // ✅ Par défaut, ay wa7ed t-sajjal f l-site rah User
    };

    this.authService.register(dataToSubmit).subscribe({
      next: (response) => {
        alert('Inscription réussie !');
        this.toggleView(true); 
      },
      error: (err) => {
        alert("Erreur lors de l'inscription.");
      }
    });
  }

  onLogin() {
    this.authService.login(this.loginData).subscribe({
      next: (response: any) => {
        // ✅ 1. N-forcew l-role li khtariti nti f l-UI
        const userToStore = { ...response, role: this.selectedRole };
        
        // ✅ 2. Khbbi f localStorage b smiya mwa77da
        localStorage.setItem('aura_user', JSON.stringify(userToStore));

        // ✅ 3. Redirection dynamique
        if (this.selectedRole === 'ADMIN') {
          console.log("Direction Dashboard...");
          this.router.navigate(['/admin-dashboard']);
        } else {
          console.log("Direction Profile...");
          this.router.navigate(['/profile']);
        }
      },
      error: (err) => {
        alert("Email ou mot de passe incorrect !");
      }
    });
  }

  toggleView(isLogin: boolean) {
    this.isLoginView = isLogin;
    if (isLogin) {
      this.registerData = { fullname: '', email: '', password: '', confirmPassword: '' };
    } else {
      this.loginData = { email: '', password: '' };
    }
  }
}