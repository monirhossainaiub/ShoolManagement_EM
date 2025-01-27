import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CountryService } from '../../core/services/country-service';
import { AlertService } from '../../shared/alert/alert.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Country, Field } from './models/country';
import { DialogFormComponent } from '../../shared/components/dialog-form/dialog-form.component';
import { ConfirmationDialogData } from '../../shared/services/utility.service';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
    selector: 'app-countries',
    templateUrl: './countries.component.html',
    styleUrl: './countries.component.scss',
    standalone: false
})
export class CountriesComponent implements OnInit {
  title='Countries';
  entityName='Country';
  countryForm: FormGroup;
  countries: Country[] = [];
  countryFields: any[] = [];
  columns = [{ field: 'name', header: 'Name' }];

  constructor(
    private countryService: CountryService,
    private alertService: AlertService,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private cdr: ChangeDetectorRef // Add ChangeDetectorRef here
  ) {
    this.countryForm = this.fb.group({});
    this.countryFields = [
      { name: 'id', label: 'ID', type: 'hidden' },
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        validators: [Validators.required],
      },
    ];
  }

  ngOnInit(): void {
    this.getCountries();
  }

  getCountries() {
    this.countryService.getAll().subscribe({
      next: (data: Country[]) => {
        this.countries = data;
        console.log(data);
      },
      error: (error) => {
        this.alertService.showAlert('danger', error.error.errors?.[0]);
      },
    });
  }

  addNewItem() {
    let country: Country = {
      // id: undefined,
      name: ''
    };
    this.openDialog(country);
  }

  editItem(country: Country) {
    this.openDialog(country);
  }

  deleteItem(country: Country) {
    this.deleteDialog(country);
  }

  openDialog(item?: Country) {
    const dialogRef = this.dialog.open(DialogFormComponent, {
      // width: '600px',
      // height: '500px',
      disableClose: true,
      data: {
        entityName: 'Country',
        form: this.fb.group(this.createFormControls(item)),
        fields: this.countryFields,
      },
    });

    dialogRef.afterClosed().subscribe((result: Country) => {
      if (result) {
        // result.name = result.name?.trim();

        if (!result.id) {
          this.countryService.add(result).subscribe({
            next: (data: Country) => {
              this.countries = [data, ...this.countries];
              this.alertService.showAlert(
                'success',
                `${data.name} added succesfully`
              );
            },
            error: (error) => {
              console.error('Error during add:', error.error.errors?.[0]);
            },
          });
        } else {
          this.countryService.update(result.id, result).subscribe({
            next: (data: Country) => {
              const index = this.countries.findIndex(
                (category) => category.id === result.id
              );
              if (index !== -1) {
                this.countries = [
                  ...this.countries.slice(0, index),
                  { ...data },
                  ...this.countries.slice(index + 1),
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

  deleteDialog(item: Country): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Delete Country',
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
        this.countryService.delete(item.id!).subscribe({
          next: () => {
            this.countries = this.countries.filter(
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

  createFormControls(item?: Country) {
    const controls: Record<string, any> = {};

    this.countryFields.forEach((field: Field) => {
      const fieldName = field.name as keyof Country;
      controls[fieldName] = [
        item ? item[fieldName] : '',
        field['validators'] || [], // Access 'validators' through an index signature
      ];
    });

    return controls;
  }
}
