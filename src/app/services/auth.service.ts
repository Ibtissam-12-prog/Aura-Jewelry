import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // ✅ Had l-URL khassu i-koun nican m3a Spring Boot dyalk
  private API_URL = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) { }

  /**
   * 1. Inscription (S'inscrire)
   * Kat-sefet l-user l l-Backend bach i-t-sajjal f MySQL
   */
  register(userData: any): Observable<any> {
    return this.http.post(`${this.API_URL}/register`, userData);
  }

  /**
   * 2. Connexion (Se connecter)
   * Kat-checki m3a l-backend w melli k-i-rj3 l-user, k-n-khabiwh
   */
  login(credentials: any): Observable<any> {
    return this.http.post(`${this.API_URL}/login`, credentials).pipe(
      tap((response: any) => {
        // Melli k-i-khdem l-login, n-khabiw d-data f l-navigateur
        this.saveUser(response);
      })
    );
  }

  /**
   * 3. Stockage dial l-User (Local Storage)
   */
  private saveUser(user: any): void {
    localStorage.setItem('aura_user', JSON.stringify(user));
  }

  /**
   * 4. Recuperation dial l-User m-connecti
   * Hadi hiya li ghadi n-sta3mlo f page "Profile"
   */
  getUser(): any {
    const user = localStorage.getItem('aura_user');
    return user ? JSON.parse(user) : null;
  }

  /**
   * 5. Déconnexion
   */
  logout(): void {
    localStorage.removeItem('aura_user');
  }

  /**
   * 6. Check wach m-connecti
   */
  isLoggedIn(): boolean {
    return localStorage.getItem('aura_user') !== null;
  }
}