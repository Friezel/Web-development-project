import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { AdminPage } from './admin-page/admin-page';
import { Signup } from './auth/signup/signup';
import { Login } from './auth/login/login';
import { loggedInGuard } from './logged-in-guard';
import { PageNotFound } from './page-not-found/page-not-found';
import { isLoggedInGuardGuard } from './is-logged-in-guard-guard';
import { leavePageGuardGuard } from './leave-page-guard-guard';


export const routes: Routes = [
    {path:'',component: HomePage},
    {path:'admin/:name',component: AdminPage,canActivate:[loggedInGuard],canDeactivate:[leavePageGuardGuard]},
    {path:'login',component:Login,canActivate:[isLoggedInGuardGuard]},
    {path:'login/signup',component:Signup,canActivate:[isLoggedInGuardGuard]},
    {path: '**', component: PageNotFound}
];
