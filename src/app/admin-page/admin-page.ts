import { Component, inject,signal } from '@angular/core';
import { Banner } from '../top/banner/banner';
import { Logo } from '../top/logo/logo';
import { Tussentitel } from '../tussentitel/tussentitel';
import { Tarieven } from '../tarieven/tarieven';
import { AuthService } from '../auth/auth-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [Banner, Logo, Tussentitel, Tarieven],
  selector: 'app-admin-page',
  styleUrl: './admin-page.css',
  templateUrl: './admin-page.html',
})
export class AdminPage {
  private authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  user=signal("");
  onLogout():void{
    this.authService.logout();
  }
  ngOnInit(): void{
    this.user.set(this.route.snapshot.params['name']);
  }
}
