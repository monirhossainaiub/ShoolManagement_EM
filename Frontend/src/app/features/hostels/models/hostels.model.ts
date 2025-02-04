import { BaseEntity } from "../../../shared/models/audit-entity";

export interface Field {
  name: keyof Hostel; // Ensure 'name' matches keys in Hostel
  label: string;
  type: string;
  validators?: any[]; // Optional validators for form validation
  options?: any[]; // Optional options for select fields
  errorMessages?: { [key: string]: string }; // Optional error messages for form validation
  [key: string]: any; // Other dynamic properties
}

export interface Hostel extends BaseEntity {
  id?: number;
  name: string;
  active?: boolean;
  typeId: number; 
  capacity?: number;
  intake?: number;
  address?: string;
  description?: string;
  hostelTypeName?: string; // The name of the ExpenseHead (associated)
}
