import { Component } from '@angular/core';
import { TitleSectionComponent } from '../../../../shared/ui/components/title-section/title-section.component';
import { CategoriesComponent } from '../../../categories/pages/categories/categories.component.js';

@Component({
  imports: [TitleSectionComponent, CategoriesComponent],
  selector: 'app-category-section',
  styleUrl: './category-section.component.css',
  templateUrl: './category-section.component.html',
})
export class CategorySectionComponent {}
