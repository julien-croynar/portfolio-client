import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {ExperienceInfoComponent} from "@features/about/components";
import {ExperienceService} from '../../services/experience/experience.service';

@Component({
  selector: 'app-experience',
    imports: [
        ExperienceInfoComponent
    ],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  private readonly experienceService= inject(ExperienceService);
  allExperiences =  computed(() => this.experienceService.allExperiences());
}
