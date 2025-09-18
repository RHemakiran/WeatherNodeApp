import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Userpreference } from './userpreference';

describe('Userpreference', () => {
  let component: Userpreference;
  let fixture: ComponentFixture<Userpreference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Userpreference]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Userpreference);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
