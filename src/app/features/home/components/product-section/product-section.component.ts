import { Component, inject, signal } from '@angular/core';
import { ProductCardComponent } from '../../../../shared/ui/components/product-card/product-card.component.js';
import { TitleSectionComponent } from '../../../../shared/ui/components/title-section/title-section.component';
import { ProductService } from '../../../../core/services/product.service.js';
import type { Product } from '../../../../core/models/product.interface.js';

@Component({
  imports: [ProductCardComponent, TitleSectionComponent],
  selector: 'app-product-section',
  styleUrl: './product-section.component.css',
  templateUrl: './product-section.component.html',
})
export class ProductSectionComponent {
  private readonly productService = inject(ProductService);

  allProducts = signal<Product[]>([]);
  ngOnInit(): void {
    this.getAllProducts();
  }
  getAllProducts() {
    this.productService.getAllProducts().subscribe({
      next: (res) => {
        this.allProducts.set(res.data);
      },
    });
  }
}
