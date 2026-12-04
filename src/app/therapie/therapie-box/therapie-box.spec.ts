import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TherapieBox } from './therapie-box';

describe('TherapieBox', () => {
  let component: TherapieBox;
  let fixture: ComponentFixture<TherapieBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TherapieBox],
    }).compileComponents();

    fixture = TestBed.createComponent(TherapieBox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
