import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {SkillService} from '../../../about/services/skill/skill.service';
import {RouterLink} from '@angular/router';
import {BadgeComponent} from '@shared/components';
@Component({
  selector: 'app-skills-overview',
  imports: [
    RouterLink,
    BadgeComponent
  ],
  templateUrl: './skills-overview.component.html',
  styleUrl: './skills-overview.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsOverviewComponent {
  skillService = inject(SkillService);
  featuredSkills = computed(() => this.skillService.featuredSkills());

}
