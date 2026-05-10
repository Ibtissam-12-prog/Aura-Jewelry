import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { ReviewListComponent } from './components/review-list/review-list.component';
import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
import { CartComponent } from './components/cart/cart.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard';
import { authGuard } from './guards/auth-guard'; // Men ghir '.' f l-ekher w bedli l-ghat b '-'

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'reviews', component: ReviewListComponent },
  { path: 'login', component: LoginComponent },
  { path: 'profile', component: ProfileComponent },
  { path: 'cart', component: CartComponent },
{ 
  path: 'admin-dashboard', 
  component: AdminDashboardComponent 
  // canActivate: [authGuard]  <-- Commenti hada choufi wach ghadi d-douz
},
  { path: '**', redirectTo: '' }
];