import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableParentCollapseComponent } from './table-parent-collapse.component';

describe('TableParentCollapseComponent', () => {
  let component: TableParentCollapseComponent;
  let fixture: ComponentFixture<TableParentCollapseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableParentCollapseComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TableParentCollapseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
