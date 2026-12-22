import { Directive, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appMakeHeader]',
})
export class MakeHeader implements OnInit {
  constructor(private ref: ElementRef){}

  ngOnInit(): void {
    this.ref.nativeElement.style.fontFamily = 'Elise_Fancy_Font';
  }
}
