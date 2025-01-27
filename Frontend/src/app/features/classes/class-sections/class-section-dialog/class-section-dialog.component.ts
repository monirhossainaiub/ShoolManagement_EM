import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup } from '@angular/forms';
import { SectionService } from '../../../../core/services/section-service';
import { AlertService } from '../../../../shared/alert/alert.service';


@Component({
    selector: 'app-class-section-dialog',
    templateUrl: './class-section-dialog.component.html',
    styleUrl: './class-section-dialog.component.scss',
    standalone: false
})
export class ClassSectionDialogComponent implements OnInit {
  form: FormGroup;
  classes: any[] = [];
  sections: any[] = [];
  selectedClassId: number | null = null;
  selectedSectionIds: number[] = [];
  originalSectionIds: number[] = [];
  assignedClassesWithSections: any[] = [];

  constructor(
    private fb: FormBuilder,
    private sectionService: SectionService,
    private alertService: AlertService,
    private dialogRef: MatDialogRef<ClassSectionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      classId: [''],
      sectionId: [[]],
    });
  }

  ngOnInit(): void {
    // Initially disable the sectionId dropdown if no class is selected
    this.form.controls['sectionId'].disable(); // Initially disable section dropdown
    if (this.selectedClassId) {
      this.fetchSectionsForClass(this.selectedClassId);
    }
  }

  getSectionsByClassId(classId: number): any[] {
    const classData = this.data.assignedClassesWithSections.find(
      (item: any) => item.classId === classId
    );
    return classData ? classData.sections : [];
  }

  onClassChange(event: any): void {
    const classId = event.value;
    this.selectedClassId = classId || null;
    if (this.selectedClassId) {
      this.fetchSectionsForClass(this.selectedClassId);
      this.form.controls['sectionId'].enable(); // Enable section dropdown when a class is selected
    } else {
      this.form.controls['sectionId'].disable(); // Disable section dropdown when no class is selected
      this.selectedSectionIds = [];
      this.form.controls['sectionId'].setValue([]); // Reset section selection
    }
  }

  toggleSectionSelection(sectionId: number): void {
    const index = this.selectedSectionIds.indexOf(sectionId);
    if (index === -1) {
      this.selectedSectionIds.push(sectionId);
    } else {
      this.selectedSectionIds.splice(index, 1);
    }
    this.form.controls['sectionId'].setValue(this.selectedSectionIds);
  }

  // Handle changes in the section selection
  onSectionChange(): void {
    const sectionIds = this.form.controls['sectionId'].value;
    this.selectedSectionIds = sectionIds || [];
  }

  // Determine if the Save button should be enabled
  isSaveDisabled(): boolean {
    return (
      this.selectedSectionIds.length === 0 || // No section selected
      JSON.stringify(this.selectedSectionIds) === JSON.stringify(this.originalSectionIds) // No change in section selection
    );
  }
  
  onSave(): void {
    if (this.form.valid) {
      this.dialogRef.close({
        classId: this.selectedClassId,
        sectionIds: this.selectedSectionIds,
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  fetchSectionsForClass(classId: number): void {
    const classData = this.data.assignedClassesWithSections.find(
      (item: any) => item.id === classId
    );
    if (classData) {
      this.sections = classData.sections;
      this.originalSectionIds = this.sections.map((section: any) => section.id);
      this.selectedSectionIds = [...this.originalSectionIds]; // Preselect the original sections for this class
      this.form.controls['sectionId'].setValue(this.selectedSectionIds); // Update form with selected sections
    }
  }
}