import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';  // Make sure you have routes defined

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes)  // Provide routes if you have them
  ]
}).catch(err => console.error(err));