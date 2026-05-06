import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvailableBadgeComponent } from './available-badge.component';

describe('AvailableBadgeComponent', () => {
  let component: AvailableBadgeComponent;
  let fixture: ComponentFixture<AvailableBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvailableBadgeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AvailableBadgeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
