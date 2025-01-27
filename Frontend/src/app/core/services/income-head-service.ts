import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IncomeHead } from '../../features/income-heads/models/incomeHead.model';
import { IncomeHeadRepository } from '../repositories/income-head-repository';

@Injectable({
  providedIn: 'root'
})
export class IncomeHeadService {
  constructor(private incomeHeadRepository: IncomeHeadRepository) {}

  getAll(): Observable<IncomeHead[]> {
    return this.incomeHeadRepository.getAll();
  }

  getById(id: number): Observable<IncomeHead> {
    return this.incomeHeadRepository.getById(id);
  }

  add(incomeHead: IncomeHead): Observable<IncomeHead> {
    return this.incomeHeadRepository.create(incomeHead);
  }

  update(id: number, incomeHead: IncomeHead): Observable<IncomeHead> {
    return this.incomeHeadRepository.update(id, incomeHead);
  }

  delete(id: number): Observable<void> {
    return this.incomeHeadRepository.delete(id);
  }
  
  // Additional business logic related to categories can be added here
}
