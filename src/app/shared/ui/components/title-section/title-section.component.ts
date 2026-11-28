import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-title-section',
  styleUrl: './title-section.component.css',
  templateUrl: './title-section.component.html',
})
export class TitleSectionComponent {
  title = input.required<string>();
  highlight = input.required<string>();
}
