import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, Routes } from '@angular/router';

import { App } from './app/app';
import { ListeAppro } from './app/component/liste-appro/liste-appro';
import { Approvisionnement } from './app/component/approvisionnement/approvisionnement';

const routes: Routes = [
  { path: '', component: ListeAppro }, // page par défaut
  { path: 'approvisionnement', component: Approvisionnement },
  { path: 'liste-appro', component: ListeAppro },
];

bootstrapApplication(App, {
  providers: [
    provideRouter(routes)
  ]
});
