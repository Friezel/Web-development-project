import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Handtekening } from './handtekening';

describe('Handtekening', () => {
  let component: Handtekening;
  let fixture: ComponentFixture<Handtekening>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Handtekening],
    }).compileComponents();

    fixture = TestBed.createComponent(Handtekening);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
