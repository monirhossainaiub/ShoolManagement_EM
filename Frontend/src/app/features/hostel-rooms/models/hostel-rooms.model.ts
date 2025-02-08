import { BaseEntity } from "../../../shared/models/audit-entity";

export interface Field {
  name: keyof HostelRoom; // Ensure 'name' matches keys in HostelRoom
  label: string;
  type: string;
  validators?: any[]; // Optional validators for form validation
  options?: any[]; // Optional options for select fields
  errorMessages?: { [key: string]: string }; // Optional error messages for form validation
  [key: string]: any; // Other dynamic properties
}

export interface HostelRoom extends BaseEntity {
  id?: number; // Optional because it might not be set for new records
  number: string; // Changed from 'name' to 'number' to match the backend model
  active?: boolean;
  hostelId: number; // Added to match the backend model
  roomTypeId: number; // Changed from 'typeId' to 'roomTypeId' to match the backend model
  numberOfBed: number; // Added to match the backend model
  costPerBed: number; // Added to match the backend model
  description?: string; // Optional as per the backend model
  hostelName?: string; // Optional, for displaying the associated hostel name
  roomTypeName?: string; // Optional, for displaying the associated room type name
}