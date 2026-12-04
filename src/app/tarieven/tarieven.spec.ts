import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Tarieven } from './tarieven';

describe('Tarieven', () => {
  let component: Tarieven;
  let fixture: ComponentFixture<Tarieven>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tarieven],
    }).compileComponents();

    fixture = TestBed.createComponent(Tarieven);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
