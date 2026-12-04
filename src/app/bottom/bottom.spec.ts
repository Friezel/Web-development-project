import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bottom } from './bottom';
import { Handtekening } from './handtekening/handtekening';

describe('Bottom', () => {
  let component: Bottom;
  let fixture: ComponentFixture<Bottom>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bottom,Handtekening],
    }).compileComponents();

    fixture = TestBed.createComponent(Bottom);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
