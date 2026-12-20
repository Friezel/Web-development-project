import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { AdminPage } from './admin-page/admin-page';
import { Signup } from './auth/signup/signup';
import { Login } from './auth/login/login';
import { loggedInGuard } from './logged-in-guard';
import { PageNotFound } from './page-not-found/page-not-found';


export const routes: Routes = [
    {path:'',component: HomePage},
    {path:'admin/:name',component: AdminPage,canActivate:[loggedInGuard]},
    {path:'login',component:Login},
    {path:'login/signup',component:Signup},
    {path: '**', component: PageNotFound}
];
