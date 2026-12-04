import { Component } from '@angular/core';
import { Logo } from './logo/logo';
import { Nav } from './nav/nav';
import { Banner } from './banner/banner';

@Component({
  imports: [Logo,Nav,Banner],
  selector: 'app-top',
  styleUrl: './top.css',
  templateUrl: './top.html',
})
export class Top {}
