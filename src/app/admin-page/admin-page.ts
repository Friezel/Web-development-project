import { Component } from '@angular/core';
import { Banner } from '../top/banner/banner';
import { Logo } from '../top/logo/logo';
import { Tussentitel } from '../tussentitel/tussentitel';
import { Tarieven } from '../tarieven/tarieven';

@Component({
  imports: [Banner, Logo, Tussentitel, Tarieven],
  selector: 'app-admin-page',
  styleUrl: './admin-page.css',
  templateUrl: './admin-page.html',
})
export class AdminPage {}
