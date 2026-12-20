import { Component, inject,OnInit,signal } from '@angular/core';
import { Banner } from '../top/banner/banner';
import { Logo } from '../top/logo/logo';
import { Tussentitel } from '../tussentitel/tussentitel';
import { AuthService } from '../auth/auth-service';
import { ActivatedRoute } from '@angular/router';
import { CanComponentDeactivate } from '../leave-page-guard-guard';
import { Observable } from 'rxjs';

@Component({
  imports: [Banner, Logo, Tussentitel],
  selector: 'app-admin-page',
  styleUrl: './admin-page.css',
  templateUrl: './admin-page.html',
})
export class AdminPage implements OnInit,CanComponentDeactivate {
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  user=signal("");
  saved = false;
  onLogout():void{
    this.authService.logout();
  }
  onSubmit(): void{
    this.saved=true;
  }
  ngOnInit(): void{
    this.user.set(this.route.snapshot.params['name']);
  }
  canDeactivate(): Observable<boolean> | Promise<boolean> | boolean {
    if(!this.saved){
      return confirm('Wil je de pagina verlaten zonder op te slaan?');
    }
    return true;
  }
}
