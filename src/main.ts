import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/components/paginas/app/app.config';
import { App } from './app/components/paginas/app/app'
import localeEs from '@angular/common/locales/es';
import { registerLocaleData } from '@angular/common';


registerLocaleData(localeEs);

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
