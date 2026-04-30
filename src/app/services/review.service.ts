import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {

  // ✅ 1. L-base URL khassu i-7bess f "reviews"
  private apiUrl = 'http://localhost:8080/api/reviews';

  constructor(private http: HttpClient) { }

  // ✅ 2. Hna ghadi i-welli: .../api/reviews/all (S-7i7)
  getAllReviews(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/all`);
  }

  // ✅ 3. Hna ghadi i-welli: .../api/reviews/product/{id}
  getReviewsByProductId(productId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/product/${productId}`);
  }

  // ✅ 4. Hna ghadi i-welli: .../api/reviews/add
  addReview(review: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/add`, review);
  }
}