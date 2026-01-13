import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/journey-list/journey-list.component')
      .then(m => m.JourneyListComponent)
  },
  {
    path: 'journeys/:id',
    loadComponent: () => import('./features/journey-detail/journey-detail.component')
      .then(m => m.JourneyDetailComponent)
  },
  {
    path: 'journeys/:id/artifacts',
    loadComponent: () => import('./features/artifact-viewer/artifact-viewer.component')
      .then(m => m.ArtifactViewerComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
