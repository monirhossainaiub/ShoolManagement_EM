import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AlertService } from '../../shared/alert/alert.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { Field, Section } from './models/section.model';
import { SectionService } from '../../core/services/section-service';


@Component({
    selector: 'app-sections',
    templateUrl: './sections.component.html',
    styleUrl: './sections.component.scss',
    standalone: false
})
export class SectionsComponent implements OnInit {
  title='Sections';
  entityName='Section';
  sectionForm: FormGroup;
  sections: Section[] = [];
  sectionFields: any[] = [];
  columns = [
    { field: 'name', header: 'Name', width: '30%' },
    { field: 'description', header: 'Description', width: 'auto' },
    { field: 'active', header: 'Active', type: "checkbox", width: 'auto' },
  ];

  constructor(
    private sectionService: SectionService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.sectionForm = this.fb.group({});
    this.generateFormFields();    
  }

  generateFormFields(){
    this.sectionFields = [
      { name: 'id', label: 'ID', type: 'hidden' },
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        validators: [Validators.required],
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        validators: [],
      },
      {
        name: 'active',
        label: 'Active',
        type: 'checkbox',
        validators: [],
      },
    ];
  }

  ngOnInit(): void {
    this.getAll();
  }

  getAll() {
    this.sectionService.getAll().subscribe({
      next: (data: Section[]) => {
        this.sections = data;
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let section: Section = {
      name: '',
      description: '',
      active: true
    };
    this.openDialog(section);
  }

  editItem(section: Section) {
    this.openDialog(section);
  }

  deleteItem(section: Section) {
    this.deleteDialog(section);
  }

  openDialog(item?: Section) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'Section',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.sectionFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: Section) => {
      if (result) {
        result.name = result.name?.trim();

        if (!result.id) {
          this.sectionService.add(result).subscribe({
            next: (data: Section) => {
              this.sections = [data, ...this.sections];
              this.alertService.showAlert(
                'success',
                `${data.name} added succesfully`
              );
            },
            error: (error) => {
              this.alertService.showAlert('danger', error.error.errors?.[0]);
            },
          });
        } else {
          this.sectionService.update(result.id, result).subscribe({
            next: (data: Section) => {
              const index = this.sections.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.sections = [
                  ...this.sections.slice(0, index),
                  { ...data },
                  ...this.sections.slice(index + 1),
                ];
              }
              this.alertService.showAlert(
                'success',
                `${data.name} updated successfully`
              );
            },
            error: (error) => {
              this.alertService.showAlert('danger', error.error.errors?.[0]);
            },
          });
        }
      }
    });
  }

  deleteDialog(item: Section): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Section',
      message: `Are you sure you want to delete ${item.name}?`,
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
    };

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: dialogData,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.sectionService.delete(item.id!).subscribe({
          next: () => {
            this.sections = this.sections.filter(
              (attr) => attr.id !== item.id
            );
            this.alertService.showAlert(
              'success',
              `${item.name} deleted successfully`
            );
          },
          error: (error) => {
            const errorMessage =
              error.error.errors?.[0] || `Failed to delete ${item.name}`; // Use the first error or fallback message
            this.alertService.showAlert('danger', errorMessage);
          },
        });
      }
    });
  }

  createFormControls(item?: Section) {
    const controls: Record<string, any> = {};

    this.sectionFields.forEach((field: Field) => {
      const fieldName = field.name as keyof Section;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
