
import { BaseEntity } from "../../../shared/models/audit-entity";

export interface Field {
  id?: number;
  name: string;
  description:string;
  [key: string]: any;
}

export interface Section extends BaseEntity {
    id?: number;
    name: string;
    active: boolean;
    description?:string;
  }

  export interface SectionDto {
    id?: number  | null;
    name: string;
    active: boolean;
    description: string;
  }
  