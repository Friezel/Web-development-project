import { Component,Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-therapie-box',
  styleUrl: './therapie-box.css',
  templateUrl: './therapie-box.html',
})
export class TherapieBox {
  @Input() dir: string="left";
  @Input() title : string="";
  @Input() list : string[] = new Array();
}
