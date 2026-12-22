import { Routes } from "@angular/router";
import { leavePageGuardGuard } from "../leave-page-guard-guard";
import { loggedInGuard } from "../logged-in-guard";

export const adminroutes: Routes = [
    {
        path:'lazyloading',
        loadComponent: ()=>
            import('./lazyloading/lazyloading').then((m)=>m.Lazyloading)
    },
    {
        path:':name',
        loadComponent: ()=>
            import('./admin-page').then((m)=>m.AdminPage),
        canActivate:[loggedInGuard],
        canDeactivate:[leavePageGuardGuard]
    }
];