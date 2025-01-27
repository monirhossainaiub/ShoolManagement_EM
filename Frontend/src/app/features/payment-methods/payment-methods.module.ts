import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PaymentMethodsRoutingModule } from './payment-methods-routing.module';
import { PaymentMethodsComponent } from './payment-methods.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    PaymentMethodsComponent
  ],
  imports: [
    CommonModule,
    PaymentMethodsRoutingModule,
    SharedModule
  ]
})
export class PaymentMethodsModule { }
