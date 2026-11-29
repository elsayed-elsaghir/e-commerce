import { Component, inject, signal, type OnInit } from '@angular/core';
import { CategoryCardComponent } from '../../../../shared/ui/components/category-card/category-card.component';
import { ProductService } from '../../../../core/services/product.service.js';
import type { Category } from '../../../../core/models/category.interface.js';

@Component({
  imports: [CategoryCardComponent],
  selector: 'app-categories',
  styleUrl: './categories.component.css',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent implements OnInit {
  private readonly productService = inject(ProductService);

  allCategories = signal<Category[]>([]);
  ngOnInit(): void {
    this.getAllCategories();
  }
  getAllCategories() {
    this.productService.getAllCategories().subscribe({
      next: (res) => {
        console.log(res);
        this.allCategories.set(res.data);
      },
    });
  }
}
