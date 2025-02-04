
import { BaseEntity } from "../../../shared/models/audit-entity";

export interface Field {
  name: keyof HostelType; // Ensure 'name' matches keys in Expense
  label: string;
  type: string;
  validators?: any[]; // Optional validators for form validation
  options?: any[]; // Optional options for select fields
  errorMessages?: { [key: string]: string }; // Optional error messages for form validation
  [key: string]: any; // Other dynamic properties
}

export interface HostelType extends BaseEntity {
    id?: number;
    name: string;
    active?: boolean;
    description?:string;
  }

  export interface HostelTypeDto {
    id?: number  | null;
    name: string;
    active: boolean;
    description: string;
  }
  