import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { GenericRepository } from '../../shared/generic-repository';

import {API_ENDPOINTS} from '../../constants/api-endpoints';
import { environment } from '../../environment/environment';
import { Country } from '../../features/countries/models/country';


@Injectable({
  providedIn: 'root'
})
export class CountryRepository extends GenericRepository<Country> {
   

  constructor(http: HttpClient) {
    super(http, `${environment.baseURL}${API_ENDPOINTS.COUNTRIES}`);
  }

  // Additional methods for products can be added here
}

