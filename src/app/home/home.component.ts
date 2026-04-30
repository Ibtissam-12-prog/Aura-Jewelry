import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  products: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Kan-3eytou l-backend dial MySQL li kheddam f 8080
    this.http.get('http://localhost:8080/api/products').subscribe({
      next: (data: any) => {
        this.products = data;
        console.log('Produits chargés:', this.products);
      },
      error: (err) => console.error('Erreur API:', err)
    });
  }
}