
import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-form',
  templateUrl: './dialog-form.component.html',
  styleUrls: ['./dialog-form.component.scss'],
  standalone: false,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DialogFormComponent {
  form: FormGroup;
  previousFormData: any; // Store the previous form data

  constructor(
    public dialogRef: MatDialogRef<DialogFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { form: FormGroup; fields: any[]; entityName: string },
    private fb: FormBuilder
  ) {
    this.form = data.form;
    this.previousFormData = { ...this.data.form.value };
  }

  onSave() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  // isControlInvalid(controlName: string): boolean {
  //   const control = this.form.get(controlName);
  //   return control
  //     ? ((control.touched && control.hasError('required') && (control.value === null || control.value === 'null')) ||
  //         (control.invalid && control.touched))
  //     : false;
  // }

  isControlInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }

  getErrorMessage(controlName: string, errorMessages: { [key: string]: string }): string {
    const control = this.form.get(controlName);
    if (control?.hasError('required')) {
      return errorMessages?.['required'] || `${controlName} is required`;
    } else if (control?.hasError('min')) {
      return errorMessages?.['min'] || `Value must be greater than minimum allowed`;
    }
    return errorMessages?.['default'] || `Invalid field`;
  }
  

  isEditMode(): boolean {
    return !!this.form.get('id')?.value; // Returns true if 'id' has a valid value
  }

  isUpdateDisabled(): boolean {
    // Compare previous and current form values
    return JSON.stringify(this.previousFormData) === JSON.stringify(this.form.value);
  }

  onFileChange(event: Event, controlName: string): void {
    const input = event.target as HTMLInputElement;
    if (input && input.files && input.files.length > 0) {
      const file = input.files[0];
      this.form.get(controlName)?.setValue(file);
    }
  }
}