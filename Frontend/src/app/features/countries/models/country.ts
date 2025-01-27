// import { BaseEntity } from "../../../shared/models/audit-entity";

// export interface Field {
//   id?: number;
//   name: keyof Country; // specify that field.name is a key of Category
//   [key: string]: any;
// }

// export interface Country //extends BaseEntity 
// {
//   id: number;
//   name: string;
// }

//   export interface CountryDto {
//     id: number;
//     name: string;
//   }
  

import { BaseEntity } from "../../../shared/models/audit-entity";

export interface Field {
  id?: number;
  name: string;
  [key: string]: any;
}

export interface Country extends BaseEntity {
    id?: number;
    name: string;
  }

  export interface CountryDto {
    id?: number  | null;
    name: string;
  }
  