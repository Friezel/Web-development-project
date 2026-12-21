import { Routes } from "@angular/router";
import { AdminPage } from "./admin-page";
import { isLoggedInGuardGuard } from "../is-logged-in-guard-guard";
import { leavePageGuardGuard } from "../leave-page-guard-guard";
import { loggedInGuard } from "../logged-in-guard";

export const adminroutes: Routes = [
    {
        path:':name',
        loadComponent: ()=>
            import('./admin-page').then((m)=>m.AdminPage),
        canActivate:[loggedInGuard],
        canDeactivate:[leavePageGuardGuard]
    }
];