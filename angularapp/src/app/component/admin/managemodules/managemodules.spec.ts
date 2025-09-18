import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Managemodules } from './managemodules';

describe('Managemodules', () => {
  let component: Managemodules;
  let fixture: ComponentFixture<Managemodules>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Managemodules]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Managemodules);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
