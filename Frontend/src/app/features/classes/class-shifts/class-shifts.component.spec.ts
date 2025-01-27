import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassShiftsComponent } from './class-shifts.component';

describe('ClassShiftsComponent', () => {
  let component: ClassShiftsComponent;
  let fixture: ComponentFixture<ClassShiftsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClassShiftsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClassShiftsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
