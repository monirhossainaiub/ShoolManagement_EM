import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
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
  uploadProgress: number = 0; // For file upload progress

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

  isControlInvalid(controlName: string): boolean {
    const control = this.form.get(controlName);
    return control ? (control.invalid && control.touched) : false;
  }

  isEditMode(): boolean {
    return !!this.form.get('id')?.value; // Returns true if 'id' has a valid value
  }

  isUpdateDisabled(): boolean {
    return JSON.stringify(this.previousFormData) === JSON.stringify(this.form.value);
  }

  onFileChange(event: Event, controlName: string): void {
    const input = event.target as HTMLInputElement;
    if (input && input.files && input.files.length > 0) {
      const file = input.files[0];
      this.form.get(controlName)?.setValue(file);
      this.uploadProgress = 0; // Reset progress
      // Simulate file upload progress
      const interval = setInterval(() => {
        if (this.uploadProgress < 100) {
          this.uploadProgress += 10; // Increment progress
        } else {
          clearInterval(interval);
        }
      }, 100);
    }
  }

   // Helper method to get object keys
   getObjectKeys(obj: any): string[] {
    return obj ? Object.keys(obj) : [];
  }
  capitalizeFirstLetter(value: string): string {
    if (!value) return '';
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();
  }
  
  getDefaultErrorMessage(field: any, control: AbstractControl | null): string {
    if (!control || !control.errors) return '';
    const errors = control.errors;
  
    const fieldName = this.capitalizeFirstLetter(field.name);
  
    if (errors['required']) {
      return field.errorMessages?.required ? field.errorMessages?.required : `${fieldName} is required.`;
    } else if (errors['minlength']) {
      return field.errorMessages?.minlength ? field.errorMessages?.minlength : `${fieldName} must be at least ${errors['minlength'].requiredLength} characters long.`;
    } else if (errors['maxlength']) {
      return field.errorMessages?.maxlength ? field.errorMessages?.maxlength : `${fieldName} cannot exceed ${errors['maxlength'].requiredLength} characters.`;
    } else if (errors['email']) {
      return field.errorMessages?.email ? field.errorMessages?.email : 'Please enter a valid email address.';
    } else if (errors['pattern']) {
      return field.errorMessages?.pattern ? field.errorMessages?.pattern : `${fieldName} does not match the required pattern.`;
    } else if (errors['min']) {
      return field.errorMessages?.min ? field.errorMessages?.min : `${fieldName} must be greater than or equal to ${errors['min'].min}.`;
    } else if (errors['max']) {
      return field.errorMessages?.max ? field.errorMessages?.max : `${fieldName} must be less than or equal to ${errors['max'].max}.`;
    } else if (errors['requiredTrue']) {
      return field.errorMessages?.requiredTrue ? field.errorMessages?.requiredTrue : `${fieldName} must be checked.`;
    } else if (errors['customError']) {
      return field.errorMessages?.customError ? field.errorMessages?.customError : errors['customError'];
    }
  
    return field.errorMessages?.default ? field.errorMessages?.default : 'Invalid input.';
  }
  

}
