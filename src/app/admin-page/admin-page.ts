import { Component, inject,OnInit,signal } from '@angular/core';
import { Banner } from '../top/banner/banner';
import { Logo } from '../top/logo/logo';
import { Tussentitel } from '../tussentitel/tussentitel';
import { AuthService } from '../auth/auth-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CanComponentDeactivate } from '../leave-page-guard-guard';
import { Observable } from 'rxjs';
import { FormsModule, NgForm } from '@angular/forms';
import { Tarief } from '../tarief';
import { DatabaseService } from '../database-service';
import { MakeHeader } from '../make-header';

@Component({
  imports: [Banner, Logo, Tussentitel,FormsModule,MakeHeader],
  selector: 'app-admin-page',
  styleUrl: './admin-page.css',
  templateUrl: './admin-page.html',
})
export class AdminPage implements OnInit,CanComponentDeactivate {
  readonly authService = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router =inject(Router);
  backendserver = inject(DatabaseService);
  user=signal("");
  saved = false;
  onLogout():void{
    this.authService.logout();
  }
  async onSubmit(form: NgForm): Promise<void> {
    if (form.invalid) {
      return;
    }

    const updates: Array<[Tarief, string]> = [
      [
        {
          Honorarium: form.value.aanvanghon,
          Tussenkomst: form.value.aanvangtus,
          Tussenkomst_verhoogt: form.value.aanvangtusverh,
          Remgeld_patient: form.value.aanvangrem,
          Remgeld_patient_verhoogt: form.value.aanvangremverh,
        },
        'Aanvangsbilan',
      ],
      [
        {
          Honorarium: form.value.evalhon,
          Tussenkomst: form.value.evaltus,
          Tussenkomst_verhoogt: form.value.evaltusverh,
          Remgeld_patient: form.value.evalrem,
          Remgeld_patient_verhoogt: form.value.evalremverh,
        },
        'Evaluatiezitting',
      ],
      [
        {
          Honorarium: form.value.behdertighon,
          Tussenkomst: form.value.behdertigtus,
          Tussenkomst_verhoogt: form.value.behdertigtusverh,
          Remgeld_patient: form.value.behdertigrem,
          Remgeld_patient_verhoogt: form.value.behdertigremverh,
        },
        'Behandeling_in_de_praktijk_30',
      ],
      [
        {
          Honorarium: form.value.behzestighon,
          Tussenkomst: form.value.behzestigtus,
          Tussenkomst_verhoogt: form.value.behzestigtusverh,
          Remgeld_patient: form.value.behzestigrem,
          Remgeld_patient_verhoogt: form.value.behzestigremverh,
        },
        'Behandeling_in_de_praktijk_60',
      ],
      [
        {
          Honorarium: form.value.indivhon,
          Tussenkomst: form.value.indivtus,
          Tussenkomst_verhoogt: form.value.indivtusverh,
          Remgeld_patient: form.value.indivrem,
          Remgeld_patient_verhoogt: form.value.indivremverh,
        },
        'Individuele_ouderbegeleiding', // gefixt
      ],
      [
        {
          Honorarium: form.value.collecthon,
          Tussenkomst: form.value.collecttus,
          Tussenkomst_verhoogt: form.value.collecttusverh,
          Remgeld_patient: form.value.collectrem,
          Remgeld_patient_verhoogt: form.value.collectremverh,
        },
        'Collectieve_ouderbegeleiding',
      ],
    ];

    try {
      for (const [tarief, key] of updates) {
        await this.backendserver.updateTarieven(tarief, key);
      }
      this.saved = true;
      await this.router.navigate(['/']);
    } catch (err) {
      console.error('Fout bij opslaan van tarieven:', err);
    }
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
  onLazyLoadingButtonClicked():void{
    this.router.navigate(['/admin/lazyloading']);
  }
}
