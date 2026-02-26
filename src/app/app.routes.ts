import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
    { path: '', component: Dashboard },
    { path: 'contact', component: Contact },
    { path: '**', redirectTo: '' }
];
