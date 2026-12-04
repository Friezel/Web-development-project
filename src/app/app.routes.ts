import { Routes } from '@angular/router';
import { HomePage } from './home-page/home-page';
import { AdminPage } from './admin-page/admin-page';
import { Signup } from './auth/signup/signup';
import { Login } from './auth/login/login';
import { loggedInGuard } from './logged-in-guard';


export const routes: Routes = [
    {path:'',component: HomePage},
    {path:'admin',component: AdminPage,canActivate:[loggedInGuard]},
    {path:'signup',component:Signup},
    {path:'login',component:Login}
];
