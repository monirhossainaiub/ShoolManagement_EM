
import { BaseEntity } from "../../../shared/models/audit-entity";

export interface Field {
  id?: number;
  name: string;
  description:string;
  [key: string]: any;
}

export interface Classm extends BaseEntity {
    id?: number;
    name: string;
    description:string;
  }

  export interface ClassmDto {
    id?: number  | null;
    name: string;
    description: string;
  }
  