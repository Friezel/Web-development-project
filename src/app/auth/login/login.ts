import { Component,inject,signal } from '@angular/core';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';
import { FormsModule,NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private authService = inject(AuthService);
  private router = inject(Router);
  invalidLogin = signal(false);

  async onLogin(form:NgForm){
    const email = form.value.email;
    const password = form.value.passwd;
    const response = await this.authService.login(email,password)
    if(!response){
      this.invalidLogin.set(true);
    }
    else{
      this.invalidLogin.set(false);
      this.router.navigate(['login/signup']);
    }
  }
}
