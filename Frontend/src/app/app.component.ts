import { Component } from '@angular/core';
import { SharedService } from './shared/shared.services';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss',
    standalone: false
})
export class AppComponent {
  title = 'EM';

  isNavbarCollapsed = true;
  private isNavbarCollapsed$: Subscription = new Subscription();

  constructor(private sharedService: SharedService){

  }
  ngOnInit(): void {
    this.onToggleSidebar();
  }

  onToggleSidebar(): void {
    this.isNavbarCollapsed$ = this.sharedService.sidebarToggled.subscribe(
      (value: boolean) => {
        this.isNavbarCollapsed = value;
      }
    )
  }
}
