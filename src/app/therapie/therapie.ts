import { Component } from '@angular/core';
import { Tussentitel } from '../tussentitel/tussentitel';
import { TherapieBox } from './therapie-box/therapie-box';

@Component({
  imports: [Tussentitel,TherapieBox],
  selector: 'app-therapie',
  styleUrl: './therapie.css',
  templateUrl: './therapie.html',
})
export class Therapie {}
