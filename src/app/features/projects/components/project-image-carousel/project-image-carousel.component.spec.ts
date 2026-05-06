import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectImageCarouselComponent } from '@features/projects/components';

describe('ProjectImageCarouselComponent', () => {
  let component: ProjectImageCarouselComponent;
  let fixture: ComponentFixture<ProjectImageCarouselComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectImageCarouselComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectImageCarouselComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
