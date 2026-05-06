import { Component } from '@angular/core';
import {HeaderComponent} from './core/layout/header/header.component';
import {RouterOutlet} from '@angular/router';
import {FooterComponent} from './core/layout/footer/footer.component';

@Component({
  selector: 'app-root',
  imports: [ HeaderComponent, FooterComponent, HeaderComponent, RouterOutlet, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
