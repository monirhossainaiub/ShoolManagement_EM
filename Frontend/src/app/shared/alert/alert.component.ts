import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { AlertService } from './alert.service';

@Component({
    selector: 'app-alert',
    templateUrl: './alert.component.html',
    styleUrl: './alert.component.scss',
    standalone: false
})
export class AlertComponent {
  message: string = '';
  alertType: 'success' | 'danger' | 'warning' | 'info' | null = null;
  private alertSubscription!: Subscription;

  constructor(private alertService: AlertService) {}

  ngOnInit(): void {
    this.alertSubscription = this.alertService.alert$.subscribe(alert => {
      if (alert) {
        this.alertType = alert.type;
        this.message = alert.message;
      } else {
        this.alertType = null;
        this.message = '';
      }
    });
  }

  dismissAlert() {
    this.alertService.clearAlert();
  }

  ngOnDestroy(): void {
    if (this.alertSubscription) {
      this.alertSubscription.unsubscribe();
    }
  }
}
