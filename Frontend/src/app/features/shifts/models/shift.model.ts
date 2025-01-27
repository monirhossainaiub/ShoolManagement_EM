
import { BaseEntity } from "../../../shared/models/audit-entity";


export interface Field {
  name: keyof Shift; // Ensure 'name' matches keys in Shift
  label: string;
  type: string;
  validators?: any[];
  [key: string]: any;
}


export interface Shift extends BaseEntity {
  id?: number;
  name: string;
  active: boolean;
  description?: string;
  startTime: string | null; // Time as a string (e.g., "09:00:00")
  endTime: string | null;   // Time as a string
}

export interface ShiftDto {
  id?: number | null;
  name: string;
  active: boolean;
  description: string;
  startTime: string; // Time as a string (e.g., "09:00:00")
  endTime: string;   // Time as a string
}

  