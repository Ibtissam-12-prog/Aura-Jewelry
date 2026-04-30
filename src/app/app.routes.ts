import { Routes } from '@angular/router';
// ⚠️ Checki smiya d l-dossiers! Ila kant l-bidya d Capital, bedliha hna (maslan ./Home/...)
 import { HomeComponent } from './home/home.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
 import { ReviewListComponent } from './components/review-list/review-list.component';
 import { LoginComponent } from './login/login.component';
import { ProfileComponent } from './profile/profile.component';
import { CartComponent } from './components/cart/cart.component';

// ✅ Darouri t-zidi 'export' hna bach 'app.config.ts' i-choufha
export const routes: Routes = [
   { path: '', component: HomeComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'product/:id', component: ProductDetailComponent },
   { path: 'reviews', component: ReviewListComponent },
   { path: 'login', component: LoginComponent },
   { path: 'profile', component: ProfileComponent },
   { path: 'cart', component: CartComponent }
];
