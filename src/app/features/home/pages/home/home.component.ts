import { Component } from '@angular/core';
import { SliderComponent } from '../../components/slider/slider.component.js';
import { CategorySectionComponent } from '../../components/category-section/category-section.component.js';
import { ProductSectionComponent } from '../../components/product-section/product-section.component.js';
import { TitleSectionComponent } from '../../../../shared/ui/components/title-section/title-section.component';

@Component({
  imports: [
    SliderComponent,
    CategorySectionComponent,
    ProductSectionComponent,
    TitleSectionComponent,
  ],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
