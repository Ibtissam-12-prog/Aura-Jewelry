import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReviewService } from '../../services/review.service';

@Component({
  selector: 'app-review-list',
  standalone: true,
  imports: [CommonModule],
  // ✅ Bedli had s-star bach i-welli i-l9a l-fichie
  templateUrl: './review-list.component.html', 
  // ✅ Checki smiya d l-CSS, ila kan smitou review-list.css bedliha hna
  styleUrls: ['./review-list.component.css'] 
})
export class ReviewListComponent implements OnInit {
  @Input() productId!: number;
  reviews: any[] = [];

  constructor(private reviewService: ReviewService) {}

  ngOnInit(): void {
  this.reviewService.getAllReviews().subscribe({
    next: (data) => {
      console.log("Data jat men l-API:", data); // Checki wach had l-message k-i-tla3 f console
      this.reviews = data;
    },
    error: (err) => console.error("Mouchkil f l-appel:", err)
  });
}
}