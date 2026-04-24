import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Drivers } from './pages/drivers/drivers';
import { Courses } from './pages/courses/courses';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {
        path: '',
        component: Login
    },
    {
        path: 'dashboard',
        component: Dashboard,
        children: [
            {
                path: '',
                component: Home
            },
            {
                path: 'drivers',
                component: Drivers
            },
            {
                path: 'courses',
                component: Courses
            }
        ]
    },
    
];
