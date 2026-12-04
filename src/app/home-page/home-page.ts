import { Component } from '@angular/core';
import { Top } from '../top/top';
import { Therapie } from '../therapie/therapie';
import { Tarieven } from '../tarieven/tarieven';
import { Contact } from '../contact/contact';
import { Bottom } from '../bottom/bottom';

@Component({
  imports: [Top,Therapie,Tarieven,Contact,Bottom],
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})
export class HomePage {}
