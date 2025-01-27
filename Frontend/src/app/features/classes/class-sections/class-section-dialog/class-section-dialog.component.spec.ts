import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassSectionDialogComponent } from './class-section-dialog.component';

describe('ClassSectionDialogComponent', () => {
  let component: ClassSectionDialogComponent;
  let fixture: ComponentFixture<ClassSectionDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ClassSectionDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClassSectionDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
