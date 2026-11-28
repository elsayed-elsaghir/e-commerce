import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TitleSectionComponent } from './title-section.component';

describe('TitleSectionComponent', () => {
  let component: TitleSectionComponent;
  let fixture: ComponentFixture<TitleSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TitleSectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TitleSectionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
