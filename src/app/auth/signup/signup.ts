import { Component,inject } from '@angular/core';
import { AuthService } from '../auth-service';
import { Router } from '@angular/router';
import { FormsModule,NgForm } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {
  private authService = inject(AuthService);
  private router = inject(Router);

  async onSignup(form:NgForm){
    const email = form.value.email;
    const password = form.value.passwd;
    const res = await this.authService.signup(email,password);
    if(res=='success'){
      this.router.navigate(['login']);
    }else{
      alert(res);
    }
  }
}
