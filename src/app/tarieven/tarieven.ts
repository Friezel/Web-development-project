import { Component, inject, OnInit,signal } from '@angular/core';
import { Tussentitel } from '../tussentitel/tussentitel';
import { DatabaseService } from '../database-service';
import { Subscription } from 'rxjs';
import { Tarief } from '../tarief';
import { ToeuroPipe } from '../toeuro-pipe';

@Component({
  imports: [Tussentitel,ToeuroPipe],
  selector: 'app-tarieven',
  styleUrl: './tarieven.css',
  templateUrl: './tarieven.html',
})
export class Tarieven implements OnInit {
  private backendServer = inject(DatabaseService);
  tarieven = signal<Tarief[]>([]);
  tarievenSubscription!: Subscription;

  ngOnInit():void{
    this.getTarieven();
  }
  getTarieven():void{
    this.tarievenSubscription = this.backendServer.getTarieven()
    .subscribe({
      next: (tarieven)=>{
        console.log(tarieven);
        this.tarieven.set(tarieven);
      },
      error: (err)=>{
        console.log(err);
      }
    });
  }
}
