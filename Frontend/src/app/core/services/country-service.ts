import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CountryRepository } from '../repositories/country-repository';
import { Country } from '../../features/countries/models/country';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  constructor(private countryRepository: CountryRepository) {}

  getAll(): Observable<Country[]> {
    return this.countryRepository.getAll();
  }

  getById(id: number): Observable<Country> {
    return this.countryRepository.getById(id);
  }

  add(country: Country): Observable<Country> {
    return this.countryRepository.create(country);
  }

  update(id: number, country: Country): Observable<Country> {
    return this.countryRepository.update(id, country);
  }

  delete(id: number): Observable<void> {
    return this.countryRepository.delete(id);
  }

  // Additional business logic related to categories can be added here
}
