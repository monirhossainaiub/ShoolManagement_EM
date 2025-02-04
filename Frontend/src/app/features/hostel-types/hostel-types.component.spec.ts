import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HostelTypesComponent } from './hostel-types.component';

describe('HostelTypesComponent', () => {
  let component: HostelTypesComponent;
  let fixture: ComponentFixture<HostelTypesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HostelTypesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HostelTypesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
