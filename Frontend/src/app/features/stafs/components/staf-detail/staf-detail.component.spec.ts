import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StafDetailComponent } from './staf-detail.component';

describe('StafDetailComponent', () => {
  let component: StafDetailComponent;
  let fixture: ComponentFixture<StafDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [StafDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StafDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
