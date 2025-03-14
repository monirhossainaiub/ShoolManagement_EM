import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';

enum Gender {
  Male = 'Male',
  Female = 'Female',
  Other = 'Other'
}

enum BloodGroup {
  A_Positive = 'A+',
  A_Negative = 'A-',
  B_Positive = 'B+',
  B_Negative = 'B-',
  AB_Positive = 'AB+',
  AB_Negative = 'AB-',
  O_Positive = 'O+',
  O_Negative = 'O-'
}

@Component({
  selector: 'app-student-create',
  standalone: false,
  
  templateUrl: './student-create.component.html',
  styleUrl: './student-create.component.scss'
})
export class StudentCreateComponent {
  studentForm: FormGroup;
  genderOptions = Object.values(Gender);
  bloodGroupOptions = Object.values(BloodGroup);
  classList = ['Class 1', 'Class 2', 'Class 3', 'Class 4']; // Replace with actual data
  departmentList = ['Science', 'Arts', 'Commerce']; // Replace with actual data

  constructor(private fb: FormBuilder) {
    this.studentForm = this.fb.group({
      roll: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      firstName: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(30)]],
      lastName: [''],
      gender: ['', Validators.required],
      dateOfBirth: [''],
      admissionDate: ['', Validators.required],
      mobileNumber: ['', [Validators.maxLength(15)]],
      email: ['', [Validators.email]],
      bloodGroup: [''],
      height: ['', Validators.pattern('^[0-9]+$')],
      weight: ['', Validators.pattern('^[0-9]+$')],
      class: ['', Validators.required],
      department: ['', Validators.required],
      attachment: ['']
    });
  }

  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.studentForm.patchValue({ attachment: file });
    }
  }

  onSubmit() {
    if (this.studentForm.valid) {
      console.log(this.studentForm.value);
    }
  }
}
