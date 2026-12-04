import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tussentitel } from './tussentitel';

describe('Tussentitel', () => {
  let component: Tussentitel;
  let fixture: ComponentFixture<Tussentitel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tussentitel],
    }).compileComponents();

    fixture = TestBed.createComponent(Tussentitel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
