import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ContractTypesRepository } from '../repositories/contract-type-repository';
import { ContractTypes } from '../../features/contract-type/models/contract-types.model';

@Injectable({
  providedIn: 'root'
})
export class ContractTypesService {
  constructor(private contractTypesRepository: ContractTypesRepository) {}

  getAll(): Observable<ContractTypes[]> {
    return this.contractTypesRepository.getAll();
  }

  getById(id: number): Observable<ContractTypes> {
    return this.contractTypesRepository.getById(id);
  }

  add(contractTypes: ContractTypes): Observable<ContractTypes> {
    return this.contractTypesRepository.create(contractTypes);
  }

  update(id: number, contractTypes: ContractTypes): Observable<ContractTypes> {
    return this.contractTypesRepository.update(id, contractTypes);
  }

  delete(id: number): Observable<void> {
    return this.contractTypesRepository.delete(id);
  }
  
  getContractTypessByActive(active: boolean): Observable<any> {
    return this.contractTypesRepository.getContractTypessByActive(active);
  }

  // Additional business logic related to categories can be added here
}
