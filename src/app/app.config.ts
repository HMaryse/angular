import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { DemandeMockService } from './features/private/demande-rv/services/demande.mock.service';
import { DEMANDE_SERVICE_TOKEN } from './features/private/demande-rv/services/interfaces/demande.interface.service';
import { SECURITY_SERVICE_TOKEN } from './core/services/interfaces/security.interface.service';
import { SecurityMockService } from './core/services/security.service.mocks';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes),
    {
      provide : DEMANDE_SERVICE_TOKEN,
      useClass : DemandeMockService
    },
    {
      provide : SECURITY_SERVICE_TOKEN,
      useClass : SecurityMockService
    }
  ]
};
