import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import {API_ENDPOINTS} from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { Classm } from '../../features/classes/models/class';


@Injectable({
  providedIn: 'root'
})
export class ClassRepository extends GenericRepository<Classm> {
   

  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.CLASSES}`);
  }

  // Additional methods for products can be added here
}

