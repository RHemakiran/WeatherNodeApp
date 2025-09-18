import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ecofriendly } from './ecofriendly';

describe('Ecofriendly', () => {
  let component: Ecofriendly;
  let fixture: ComponentFixture<Ecofriendly>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ecofriendly]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ecofriendly);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
