import {Component, inject} from '@angular/core';
import {ContactService} from '@core/services';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {ContactConnectComponent,AvailableBadgeComponent} from '@shared/components';

@Component({
  selector: 'app-hero',
  imports: [
    RouterLinkActive,
    RouterLink,
    ContactConnectComponent,
    AvailableBadgeComponent
  ],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  contactService = inject(ContactService);

}

