import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboardComponent {
  // Mitāl dyal l-bijoux (f-l-mustaqbal ghadi t-jibi had d-data men l-API)
  products = [
    { id: 1, name: 'Bague Aura Or', price: 2500, stock: 15, category: 'Bagues' },
    { id: 2, name: 'Collier Perle', price: 4200, stock: 8, category: 'Colliers' },
    { id: 3, name: 'Bracelet Argent', price: 1800, stock: 20, category: 'Bracelets' }
  ];

  deleteProduct(id: number) {
    if(confirm("Voulez-vous vraiment supprimer ce produit ?")) {
      this.products = this.products.filter(p => p.id !== id);
    }
  }
}