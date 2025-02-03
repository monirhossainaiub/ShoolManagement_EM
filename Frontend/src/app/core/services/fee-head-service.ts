import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { FeeHeadsRepository } from '../repositories/fee-head-repository';
import { FeeHead } from '../../features/fee-heads/models/fee-head.model';

@Injectable({
  providedIn: 'root'
})
export class FeeHeadsService {
  constructor(private feeHeadsRepository: FeeHeadsRepository) {}

  getAll(): Observable<FeeHead[]> {
    return this.feeHeadsRepository.getAll();
  }

  getById(id: number): Observable<FeeHead> {
    return this.feeHeadsRepository.getById(id);
  }

  add(feeHeads: FeeHead): Observable<FeeHead> {
    return this.feeHeadsRepository.create(feeHeads);
  }

  update(id: number, feeHeads: FeeHead): Observable<FeeHead> {
    return this.feeHeadsRepository.update(id, feeHeads);
  }

  delete(id: number): Observable<void> {
    return this.feeHeadsRepository.delete(id);
  }
  
  getFeeHeadssByActive(active: boolean): Observable<any> {
    return this.feeHeadsRepository.getFeeHeadssByActive(active);
  }

  // Additional business logic related to categories can be added here
}
