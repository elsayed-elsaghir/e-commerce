import { Component, inject, signal, type OnInit } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service.js';
import { ActivatedRoute } from '@angular/router';
import type { Product } from '../../../../core/models/product.interface.js';
import { CurrencyPipe } from '@angular/common';
import { RatingStarsComponent } from '../../../../shared/ui/components/rating-stars/rating-stars.component';

@Component({
  imports: [CurrencyPipe, RatingStarsComponent],
  selector: 'app-shop-details',
  styleUrl: './shop-details.component.css',
  templateUrl: './shop-details.component.html',
})
export class ShopDetailsComponent implements OnInit {
  private readonly productService = inject(ProductService);
  private readonly activatedRoute = inject(ActivatedRoute);

  product = signal<Product>({} as Product);
  ngOnInit(): void {
    this.getProductId();
  }
  getProductId() {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.getSingleProduct(params.get('id')!);
    });
  }
  getSingleProduct(productId: string) {
    this.productService.getSingleProduct(productId).subscribe({
      next: (res) => {
        console.log(res.data);
        this.product.set(res.data);
      },
    });
  }
}
