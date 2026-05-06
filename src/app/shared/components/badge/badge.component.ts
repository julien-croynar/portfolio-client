import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {SkillModel} from '../../../features/about/models/skill.model';

@Component({
  selector: 'app-badge',
  imports: [],
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  skill = input.required<SkillModel>();
}
