import { Routes } from '@angular/router';
import { EventListComponent } from './events/event-list/event-list';

export const routes: Routes = [
  { path: 'events/:type', component: EventListComponent },
  { path: '', redirectTo: 'events/1', pathMatch: 'full' }
];
