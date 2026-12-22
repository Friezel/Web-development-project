import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Lazyloading } from './lazyloading';

describe('Lazyloading', () => {
  let component: Lazyloading;
  let fixture: ComponentFixture<Lazyloading>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Lazyloading],
    }).compileComponents();

    fixture = TestBed.createComponent(Lazyloading);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
