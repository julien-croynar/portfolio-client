import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {BadgeComponent} from '@shared/components';
import {SkillService} from '../../services/skill/skill.service';

@Component({
  selector: 'app-skills-details',
  imports: [
    BadgeComponent
  ],
  templateUrl: './skills-details.component.html',
  styleUrl: './skills-details.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsDetailsComponent {
  private readonly skillService = inject(SkillService);
  skills = computed(() => this.skillService.allSkills());

}
