import { Component, computed, input, signal } from '@angular/core';
import type { Product } from '../../../../core/models/product.interface.js';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RatingStarsComponent } from '../rating-stars/rating-stars.component';

@Component({
  imports: [CurrencyPipe, RouterLink, RatingStarsComponent],
  selector: 'app-product-card',
  styleUrl: './product-card.component.css',
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  product = input.required<Product>();
}
