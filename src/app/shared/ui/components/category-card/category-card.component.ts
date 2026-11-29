import { Component, input } from '@angular/core';
import type { Category } from '../../../../core/models/category.interface.js';

@Component({
  imports: [],
  selector: 'app-category-card',
  styleUrl: './category-card.component.css',
  templateUrl: './category-card.component.html',
})
export class CategoryCardComponent {
  category = input.required<Category>();
}
