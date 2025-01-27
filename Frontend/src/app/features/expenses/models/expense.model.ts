import { BaseEntity } from "../../../shared/models/audit-entity";

export interface Field {
  name: keyof Expense; // Ensure 'name' matches keys in Expense
  label: string;
  type: string;
  validators?: any[]; // Optional validators for form validation
  options?: any[]; // Optional options for select fields
  errorMessages?: { [key: string]: string }; // Optional error messages for form validation
  [key: string]: any; // Other dynamic properties
}

export interface Expense extends BaseEntity {
  id?: number;
  headId: number; // Foreign key for ExpenseHead
  paymentMethodId: number; // Foreign key for PaymentMethod
  amount: number;
  date: string; // ISO Date string
  description?: string;
  head?: string; // The name of the ExpenseHead (associated)
  paymentMethodName?: string; // The name of the PaymentMethod (associated)
}

export interface ExpenseDto {
  id?: number | null;
  name: string;
  active: boolean;
  description: string;
  startTime: string; // Time as a string (e.g., "09:00:00")
  endTime: string;   // Time as a string
}
