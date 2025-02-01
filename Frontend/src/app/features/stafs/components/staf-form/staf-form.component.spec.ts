import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StafFormComponent } from './staf-form.component';

describe('StafFormComponent', () => {
  let component: StafFormComponent;
  let fixture: ComponentFixture<StafFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StafFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StafFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
