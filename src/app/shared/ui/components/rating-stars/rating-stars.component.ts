import { Component, computed, input } from '@angular/core';

export type StarState = 'full' | 'half' | 'empty';
@Component({
  imports: [],
  selector: 'app-rating-stars',
  styleUrl: './rating-stars.component.css',
  templateUrl: './rating-stars.component.html',
})
export class RatingStarsComponent {
  rating = input.required<number>();
  count = input<number>(0);
  showCount = input<boolean>(true);

  protected readonly stars = computed<StarState[]>(() => {
    const average = this.rating();
    return [1, 2, 3, 4, 5].map((index) => {
      if (average >= index) return 'full';
      if (average >= index - 0.5) return 'half';
      return 'empty';
    });
  });
}
