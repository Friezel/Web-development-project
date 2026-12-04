import { Component, signal } from '@angular/core';
import { Top } from './top/top';
import { Therapie } from './therapie/therapie';
import { Tarieven } from './tarieven/tarieven';
import { Contact } from './contact/contact';
import { Bottom } from './bottom/bottom';

@Component({
  imports: [Top,Therapie,Tarieven,Contact,Bottom],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Elise_Website_3_0');
}
