import {ChangeDetectionStrategy, Component, inject} from '@angular/core';
import {ContactService} from '@core/services';

@Component({
  selector: 'app-personal-overview',
  imports: [],
  templateUrl: './personal-overview.component.html',
  styleUrl: './personal-overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonalOverviewComponent {
  contactService = inject(ContactService);

}
