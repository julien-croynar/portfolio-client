import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import { RouterLink, RouterLinkActive} from '@angular/router';
import {ContactService} from '@core/services';

@Component({
  selector: 'app-header',
  imports: [
    RouterLinkActive,
    RouterLink
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  contactService = inject(ContactService);
}


