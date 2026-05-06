import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {ExperienceInfoModel} from '../../models/experience-info.model';

@Component({
  selector: 'app-experience-info',
  imports: [],
  templateUrl: './experience-info.component.html',
  styleUrl: './experience-info.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceInfoComponent {
  info = input.required<ExperienceInfoModel>();

}
