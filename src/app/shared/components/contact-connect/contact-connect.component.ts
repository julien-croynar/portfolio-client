import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ContactService} from '../../../core/services/contact.service';

@Component({
  selector: 'app-contact-connect',
  imports: [],
  templateUrl: './contact-connect.component.html',
  styleUrl: './contact-connect.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactConnectComponent {
  contactService = inject(ContactService);
}
