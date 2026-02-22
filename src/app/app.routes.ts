import { Routes } from '@angular/router';
import { LandingPage } from './landing-page/landing-page';
import { Books } from './books/books';

export const routes: Routes = [
  { path: '', component: LandingPage },
  { path: 'books', component: Books }
];