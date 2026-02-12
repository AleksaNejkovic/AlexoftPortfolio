import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
import { ThemeService } from './app/core/services/theme.services';

bootstrapApplication(AppComponent, appConfig).then(ref => {
  ref.injector.get(ThemeService).init();
});
