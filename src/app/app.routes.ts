import { Routes } from '@angular/router';
import { Practice } from './pages/practice/practice';
import { Home } from './pages/home/home';
import { Admin } from './pages/admin/admin';
import { Problems } from './pages/problems/problems';

export const routes: Routes = [
    {
        path: 'practice',
        component: Practice
    },
    {
        path: 'problems',
        component: Problems
    },
    {
        path: 'admin',
        component: Admin
    },
    {
        path: '',
        component: Home
    }
];
