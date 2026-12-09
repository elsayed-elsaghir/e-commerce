import { Component, computed, DestroyRef, inject, input, signal, type OnInit } from '@angular/core';
import type { Product } from '../../../../core/models/product.interface.js';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { RatingStarsComponent } from '../rating-stars/rating-stars.component';
import { CartService } from '../../../../features/cart/services/cart.service.js';
import { finalize } from 'rxjs';
import { AuthService } from '../../../../features/auth/services/auth.service.js';
import e from 'express';

@Component({
  imports: [CurrencyPipe, RouterLink, RatingStarsComponent],
  selector: 'app-product-card',
  styleUrl: './product-card.component.css',
  templateUrl: './product-card.component.html',
})
export class ProductCardComponent {
  product = input.required<Product>();
  private readonly destroyRef = inject(DestroyRef);
  private readonly cartService = inject(CartService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  isAdding = signal(false);
  isAdded = signal<boolean>(false);
  private resetTimerId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => this.clearResetTimer()); // <-- 2nd call
  }

  addToCart(pId: string) {
    if (this.authService.hasToken()) {
      if (this.isAdding()) {
        return;
      }
      this.isAdding.set(true);
      this.cartService
        .addToCart(pId)
        .pipe(finalize(() => this.isAdding.set(false)))
        .subscribe({
          next: (res) => {
            console.log(res);
            this.clearResetTimer();
            this.isAdded.set(true);
            this.resetTimerId = setTimeout(() => {
              this.isAdded.set(false);
            }, 1200);
          },
        });
    } else {
      this.router.navigate(['/login']);
    }
  }

  private clearResetTimer(): void {
    if (this.resetTimerId !== null) {
      clearTimeout(this.resetTimerId);
      this.resetTimerId = null;
    }
  }
}
