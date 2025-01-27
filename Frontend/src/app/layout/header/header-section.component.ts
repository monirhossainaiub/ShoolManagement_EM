import { Component } from '@angular/core';
import { SharedService } from '../../shared/shared.services';

@Component({
    selector: 'app-header-section',
    templateUrl: './header-section.component.html',
    styleUrl: './header-section.component.scss',
    standalone: false
})
export class HeaderSectionComponent {
  isNavbarCollapsed = true;

  constructor(private sharedService: SharedService) {}

  onVNavCollapsable(): void {
    this.sharedService.onSidebarToggle();
    this.isNavbarCollapsed = !this.isNavbarCollapsed;
  }

  collapseNavbar(): void {
    this.isNavbarCollapsed = true;
  }

}
