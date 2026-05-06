import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ContactService} from '@core/services';
import {ContactConnectComponent} from '@shared/components';

@Component({
  selector: 'app-footer',
  imports: [
    ContactConnectComponent
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  contactService = inject(ContactService);

}
