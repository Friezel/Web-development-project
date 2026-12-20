import { Component,inject } from '@angular/core';
import { Logo } from '../top/logo/logo';
import { Banner } from '../top/banner/banner';
import { Router } from '@angular/router';

@Component({
  imports: [Logo,Banner],
  selector: 'app-page-not-found',
  styleUrl: './page-not-found.css',
  templateUrl: './page-not-found.html',
})
export class PageNotFound {
  private router = inject(Router);
  onGoBackClicked(): void{
    this.router.navigate(['/']);
  }
}
