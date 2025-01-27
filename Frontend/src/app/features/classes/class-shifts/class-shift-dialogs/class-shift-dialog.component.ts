import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ShiftService } from '../../../../core/services/shift-service';
import { AlertService } from '../../../../shared/alert/alert.service';


@Component({
    selector: 'app-class-shift-dialog',
    templateUrl: './class-shift-dialog.component.html',
    styleUrl: './class-shift-dialog.component.scss',
    standalone: false
})
export class ClassShiftDialogComponent implements OnInit {
  form: FormGroup;
  classes: any[] = [];
  shifts: any[] = [];
  selectedClassId: number | null = null;
  selectedShiftIds: number[] = [];
  originalShiftIds: number[] = [];
  assignedClassesWithShifts: any[] = [];

  constructor(
    private fb: FormBuilder,
    private shiftService: ShiftService,
    private alertService: AlertService,
    private dialogRef: MatDialogRef<ClassShiftDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      classId: [''],
      shiftId: [[]],
    });
  }

  ngOnInit(): void {
    // Initially disable the shiftId dropdown if no class is selected
    this.form.controls['shiftId'].disable(); // Initially disable shift dropdown
    if (this.selectedClassId) {
      this.fetchShiftsForClass(this.selectedClassId);
    }
  }

  getShiftsByClassId(classId: number): any[] {
    const classData = this.data.assignedClassesWithShifts.find(
      (item: any) => item.classId === classId
    );
    return classData ? classData.shifts : [];
  }

  onClassChange(event: any): void {
    const classId = event.value;
    this.selectedClassId = classId || null;
    if (this.selectedClassId) {
      this.fetchShiftsForClass(this.selectedClassId);
      this.form.controls['shiftId'].enable(); // Enable shift dropdown when a class is selected
    } else {
      this.form.controls['shiftId'].disable(); // Disable shift dropdown when no class is selected
      this.selectedShiftIds = [];
      this.form.controls['shiftId'].setValue([]); // Reset shift selection
    }
  }

  toggleShiftSelection(shiftId: number): void {
    const index = this.selectedShiftIds.indexOf(shiftId);
    if (index === -1) {
      this.selectedShiftIds.push(shiftId);
    } else {
      this.selectedShiftIds.splice(index, 1);
    }
    this.form.controls['shiftId'].setValue(this.selectedShiftIds);
  }

  // Handle changes in the shift selection
  onShiftChange(): void {
    const shiftIds = this.form.controls['shiftId'].value;
    this.selectedShiftIds = shiftIds || [];
  }

  // Determine if the Save button should be enabled
  isSaveDisabled(): boolean {
    return (
      this.selectedShiftIds.length === 0 || // No shift selected
      JSON.stringify(this.selectedShiftIds) === JSON.stringify(this.originalShiftIds) // No change in shift selection
    );
  }
  
  onSave(): void {
    if (this.form.valid) {
      this.dialogRef.close({
        classId: this.selectedClassId,
        shiftIds: this.selectedShiftIds,
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  fetchShiftsForClass(classId: number): void {
    const classData = this.data.assignedClassesWithShifts.find(
      (item: any) => item.id === classId
    );
    if (classData) {
      this.shifts = classData.shifts;
      this.originalShiftIds = this.shifts.map((shift: any) => shift.id);
      this.selectedShiftIds = [...this.originalShiftIds]; // Preselect the original shifts for this class
      this.form.controls['shiftId'].setValue(this.selectedShiftIds); // Update form with selected shifts
    }
  }
}