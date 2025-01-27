import { Injectable } from "@angular/core";

export type SortDirection = 'asc' | 'desc' | '';

export interface ConfirmationDialogData {
  title: string;
  message: string;
  confirmButtonText?: string;
  cancelButtonText?: string;
}

@Injectable({
    providedIn: 'root'
  })
  export class UtilityService {

  }