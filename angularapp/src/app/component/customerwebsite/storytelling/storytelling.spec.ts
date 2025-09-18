import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Storytelling } from './storytelling';

describe('Storytelling', () => {
  let component: Storytelling;
  let fixture: ComponentFixture<Storytelling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Storytelling]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Storytelling);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
