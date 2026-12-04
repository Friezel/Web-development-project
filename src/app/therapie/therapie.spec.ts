import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Therapie } from './therapie';

describe('Therapie', () => {
  let component: Therapie;
  let fixture: ComponentFixture<Therapie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Therapie],
    }).compileComponents();

    fixture = TestBed.createComponent(Therapie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
