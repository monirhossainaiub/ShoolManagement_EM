import { APP_ID, importProvidersFrom, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HeaderSectionComponent } from './layout/header/header-section.component';
import { SidebarSectionComponent } from './layout/sidebar/sidebar-section.component';
import { SharedModule } from './shared/shared.module';
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';
import { HTTP_INTERCEPTORS, HttpClientModule, provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { LoaderInterceptor } from './interceptors/loader.interceptor';
import { MatNativeDateModule } from '@angular/material/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTimepickerModule } from '@angular/material/timepicker';
import { MatMenuModule } from '@angular/material/menu';

@NgModule({
  declarations: [
    AppComponent,
    HeaderSectionComponent,
    SidebarSectionComponent,
 

  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule, // Needed for Angular Material
    AppRoutingModule,
    HttpClientModule,

    // ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatMenuModule,
    // MatTimepickerModule,
    // MatNativeDateModule, // Add this for timepicker functionality
    
    //NgbModule,
    SharedModule
  ],
  providers: [
    { provide: APP_ID, useValue: 'serverApp' },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoaderInterceptor,
      multi: true,
    },
    // provideAnimationsAsync(),
    provideAnimations(),
    provideHttpClient(),
    importProvidersFrom(MatNativeDateModule),
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
