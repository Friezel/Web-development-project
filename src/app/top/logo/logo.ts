import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-logo',
  styleUrl: './logo.css',
  templateUrl: './logo.html',
})
export class Logo {
  router = inject(Router)
  
  onClickLogo():void{
    this.router.navigate(['/']);
  }
}
