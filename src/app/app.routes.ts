import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Customerlist } from './customerlist/customerlist';
import { Contact } from './contact/contact';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'customerlist', component: Customerlist },
  { path: 'contact', component: Contact },
  { path: '', redirectTo: '/home', pathMatch: 'full' }
];
