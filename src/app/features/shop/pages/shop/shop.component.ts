import { Component } from '@angular/core';
import { BannerComponent } from '../../../../shared/ui/components/banner/banner.component';
import { ProductSectionComponent } from '../../../home/components/product-section/product-section.component';

@Component({
  imports: [BannerComponent, ProductSectionComponent],
  selector: 'app-shop',
  styleUrl: './shop.component.css',
  templateUrl: './shop.component.html',
})
export class ShopComponent {}
