import { Component } from '@angular/core';
import { Logo } from '../../top/logo/logo';
import { Banner } from '../../top/banner/banner';

@Component({
  imports: [Logo,Banner],
  selector: 'app-lazyloading',
  styleUrl: './lazyloading.css',
  templateUrl: './lazyloading.html',
})
export class Lazyloading {}
