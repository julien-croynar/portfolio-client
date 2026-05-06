import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactLoadingComponent } from './contact-loading.component';

describe('ContactLoadingComponent', () => {
  let component: ContactLoadingComponent;
  let fixture: ComponentFixture<ContactLoadingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactLoadingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactLoadingComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
