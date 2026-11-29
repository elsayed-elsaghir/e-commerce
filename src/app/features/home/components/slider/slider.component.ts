import { Component, CUSTOM_ELEMENTS_SCHEMA, viewChild, type ElementRef } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-slider',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  styleUrl: './slider.component.css',
  templateUrl: './slider.component.html',
})
export class SliderComponent {
  swiperEl =
    viewChild<
      ElementRef<HTMLElement & { swiper?: { slidePrev: () => void; slideNext: () => void } }>
    >('swiperEl');

  prevSlide(): void {
    this.swiperEl()?.nativeElement?.swiper?.slidePrev();
  }

  nextSlide(): void {
    this.swiperEl()?.nativeElement?.swiper?.slideNext();
  }
}
