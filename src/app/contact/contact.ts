import { Component, inject } from '@angular/core';
import { Tussentitel } from '../tussentitel/tussentitel';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  imports: [Tussentitel,ReactiveFormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  contactform!: FormGroup;
  private fb = inject(FormBuilder);
  validUserNames = /^[A-Z]+([a-zA-Z])*$/
  validEmailNames= /^[a-z0-9]+.[a-z0-9]+@[a-z]+\.[a-z]+$/
  validTelefoon= /^\+32[0-9]+$/

  ngOnInit(): void{
    this.contactform = this.fb.group({
      'achternaam': [null,{
        validators: [Validators.required,this.valide_namen.bind(this)]
      }],
      'voornaam': [null,{
        validators: [Validators.required,this.valide_namen.bind(this)]
      }],
      'achternaam_ouder': [null,{
        validators: [Validators.required,this.valide_namen.bind(this)]
      }],
      'voornaam_ouder': [null,{
        validators: [Validators.required,this.valide_namen.bind(this)]
      }],
      'telefoonnummer': [null,{
        validators: [Validators.required,this.valide_tel.bind(this)]
      }],
      'email_ouder': [null,{
        validators: [Validators.required,this.valide_email.bind(this)],
        asyncValidators: [this.emailExists],
        updateOn: 'change'
      }],
      'beschrijving': [null]
    })
  }

  onSubmit(): void{
    console.log(this.contactform.value.achternaam);
  }

  valide_namen(control: FormControl): {[s:string]:boolean}|null{
    if(!control.value){
      return null;
    }
    if(this.validUserNames.test(control.value)){
      return {'invalidNameFormat':true}
    }
    return null;
  }

  valide_email(control: FormControl): {[s:string]:boolean}|null{
    if(!control.value){
      return null;
    }
    if(this.validEmailNames.test(control.value)){
      return {'invalidEmailFormat':true}
    }
    return null;
  }

  valide_tel(control: FormControl): {[s:string]:boolean}|null{
    if(!control.value){
      return null;
    }
    if(this.validTelefoon.test(control.value)){
      return {'invalidTelFormat':true}
    }
    return null;
  }

  emailExists(control:FormControl): Promise<any> | Observable<any>{
    const answer = new Promise<any>((resolve,reject)=>{
      setTimeout(()=>{
        ///Dit moet ik nog aanpassen om de database te checken
        if(control.value==="test@gmail.com"){
          resolve({'emailNameTaken':true});
        }else{
          resolve(null);
        }
      },1500);
    });
    return answer;
  }
  
  get achternaam(){
    return this.contactform.controls['achternaam'];
  }
  get voornaam(){
    return this.contactform.controls['voornaam'];
  }
  get achternaam_ouder(){
    return this.contactform.controls['achternaam_ouder'];
  }
  get voornaam_ouder(){
    return this.contactform.controls['voornaam_ouder'];
  }
  get telefoonnummer(){
    return this.contactform.controls['telefoonnummer'];
  }
  get email_ouder(){
    return this.contactform.controls['email_ouder'];
  }
}
