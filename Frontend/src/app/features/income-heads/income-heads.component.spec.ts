import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncomeHeadsComponent } from './income-heads.component';

describe('IncomeHeadsComponent', () => {
  let component: IncomeHeadsComponent;
  let fixture: ComponentFixture<IncomeHeadsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IncomeHeadsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IncomeHeadsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
