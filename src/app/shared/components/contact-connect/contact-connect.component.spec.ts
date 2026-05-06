import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactConnectComponent } from './contact-connect.component';

describe('ContactConnectComponent', () => {
  let component: ContactConnectComponent;
  let fixture: ComponentFixture<ContactConnectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactConnectComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactConnectComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
