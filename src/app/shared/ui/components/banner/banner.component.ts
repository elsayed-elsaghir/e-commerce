import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-banner',
  styleUrl: './banner.component.css',
  templateUrl: './banner.component.html',
})
export class BannerComponent {
  title = input.required();
  description = input.required();
  icon = input.required();
}
