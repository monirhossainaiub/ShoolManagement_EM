import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormBuilder, FormGroup } from '@angular/forms';
import { GroupService } from '../../../core/services/group-service';
import { AlertService } from '../../../shared/alert/alert.service';
import { Group } from '../../groups/models/group';

@Component({
    selector: 'class-group-dialog',
    templateUrl: './class-group-dialog.component.html',
    styleUrls: ['./class-group-dialog.component.scss'],
    standalone: false
})
export class ClassGroupDialogComponent implements OnInit {
  form: FormGroup;
  classes: any[] = [];
  groups: any[] = [];
  selectedClassId: number | null = null;
  selectedGroupIds: number[] = [];
  originalGroupIds: number[] = [];
  assignedClassesWithGroups: any[] = [];

  constructor(
    private fb: FormBuilder,
    private groupService: GroupService,
    private alertService: AlertService,
    private dialogRef: MatDialogRef<ClassGroupDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.form = this.fb.group({
      classId: [''],
      groupId: [[]],
    });
  }

  ngOnInit(): void {
    // Initially disable the groupId dropdown if no class is selected
    this.form.controls['groupId'].disable(); // Initially disable group dropdown
    if (this.selectedClassId) {
      this.fetchGroupsForClass(this.selectedClassId);
    }
  }

  getGroupsByClassId(classId: number): any[] {
    const classData = this.data.assignedClassesWithGroups.find(
      (item: any) => item.classId === classId
    );
    return classData ? classData.groups : [];
  }

  onClassChange(event: any): void {
    const classId = event.value;
    this.selectedClassId = classId || null;
    if (this.selectedClassId) {
      this.fetchGroupsForClass(this.selectedClassId);
      this.form.controls['groupId'].enable(); // Enable group dropdown when a class is selected
    } else {
      this.form.controls['groupId'].disable(); // Disable group dropdown when no class is selected
      this.selectedGroupIds = [];
      this.form.controls['groupId'].setValue([]); // Reset group selection
    }
  }

  toggleGroupSelection(groupId: number): void {
    const index = this.selectedGroupIds.indexOf(groupId);
    if (index === -1) {
      this.selectedGroupIds.push(groupId);
    } else {
      this.selectedGroupIds.splice(index, 1);
    }
    this.form.controls['groupId'].setValue(this.selectedGroupIds);
  }

  // Handle changes in the group selection
  onGroupChange(): void {
    const groupIds = this.form.controls['groupId'].value;
    this.selectedGroupIds = groupIds || [];
  }

  // Determine if the Save button should be enabled
  isSaveDisabled(): boolean {
    return (
      this.selectedGroupIds.length === 0 || // No group selected
      JSON.stringify(this.selectedGroupIds) === JSON.stringify(this.originalGroupIds) // No change in group selection
    );
  }
  
  onSave(): void {
    if (this.form.valid) {
      this.dialogRef.close({
        classId: this.selectedClassId,
        groupIds: this.selectedGroupIds,
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  fetchGroupsForClass(classId: number): void {
    const classData = this.data.assignedClassesWithGroups.find(
      (item: any) => item.classId === classId
    );
    if (classData) {
      this.groups = classData.groups;
      this.originalGroupIds = this.groups.map((group: any) => group.id);
      this.selectedGroupIds = [...this.originalGroupIds]; // Preselect the original groups for this class
      this.form.controls['groupId'].setValue(this.selectedGroupIds); // Update form with selected groups
    }
  }
}
