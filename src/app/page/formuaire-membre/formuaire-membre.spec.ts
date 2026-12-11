import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormuaireMembre } from './formuaire-membre';

describe('FormuaireMembre', () => {
  let component: FormuaireMembre;
  let fixture: ComponentFixture<FormuaireMembre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormuaireMembre],
    }).compileComponents();

    fixture = TestBed.createComponent(FormuaireMembre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
