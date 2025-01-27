import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs';
import { environment } from '../../environment/environment.production';
import { SharedService } from '../../shared/shared.services';
import { ActivatedRoute, Router } from '@angular/router';
const maxMenu = 25;

@Component({
    selector: 'app-sidebar-section',
    templateUrl: './sidebar-section.component.html',
    styleUrl: './sidebar-section.component.scss',
    standalone: false
})
export class SidebarSectionComponent {
  isNavbarCollapsed = true;
  isMenuActive: boolean[] = [];
  baseURL = environment.baseURL;
  @ViewChild('toggleMenu', { static: false }) toggleMenu?: ElementRef;
  private isNavbarCollapsed$: Subscription = new Subscription();

  constructor(
    private sharedService: SharedService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.onToggleSidebar();
    this.initMenu();
  }

  onVNavCollapsable(): void {
    this.sharedService.onSidebarToggle();
    this.isNavbarCollapsed = !this.isNavbarCollapsed;
  }

  navigateToPrivacyAgreementInfo(): void {
    this.router.navigate(['/privacy-agreement-info']);
  }

  navigateToAboutApp(): void {
    console.log('about will be here ')
    // this.router.navigate(['/about-app']); this will be commnet out in real
  }

  @HostListener('document:click', ['$event.target'])
  public onClick(target: any): void {
    const clickedInside = this.toggleMenu?.nativeElement.contains(target);
    if (!clickedInside) {
      this.hideAllSubMenu();
    }
  }

  initMenu(): void {
    for (let i = 0; i < maxMenu; i++) {
      this.isMenuActive[i] = false;
    }
  }

  onSelectMenu(menuRoute: any): void {
    this.hideAllSubMenu();
    console.log(menuRoute)
    this.router.navigate([menuRoute]);
  }

  hideAllSubMenu(): void {
    this.initMenu();
  }

  onToggleActiveMenu(index: number): void {
    for (let i = 0; i < maxMenu; i++) {
      if (i === index) {
        this.isMenuActive[i] = !this.isMenuActive[i];
      } else {
        this.isMenuActive[i] = false;
      }
    }
  }

  onToggleMenu(menu: any): void {
    const vnavItemsElements = document.querySelectorAll('.vnav-items');
    vnavItemsElements.forEach(element => {
      if (menu) {
        if (element.getAttribute('id') === menu) {
          element.classList.toggle('active');
        } else {
          element.classList.remove('active');
        }
      } else if (this.isNavbarCollapsed) {
        element.classList.remove('active');
      }
    });
  }

  redirectToDashBoard(): void {
    window.location.href = `${environment.baseURL}analytics/dashboard/list`;
  }

  onToggleSidebar(): void {
    this.isNavbarCollapsed$ = this.sharedService.sidebarToggled.subscribe((value: boolean) => {
      this.isNavbarCollapsed = value;
      this.onToggleMenu('');
    });
  }

  ngOnDestroy(): void {
    this.isNavbarCollapsed$.unsubscribe();
  }

  onRedirectToReportDashboard(): void {
    this.hideAllSubMenu();
    window.location.href = `${environment.baseURL}analytics/login/keycloak?next=${environment.baseURL}analytics/dashboard/list`;
  }

  onRedirectToReportChart(): void {
    this.hideAllSubMenu();
    window.location.href = `${environment.baseURL}analytics/login/keycloak?next=${environment.baseURL}analytics/chart/list`;
  }
}
