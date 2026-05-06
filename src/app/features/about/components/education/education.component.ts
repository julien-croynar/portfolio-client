import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {ExperienceService} from '../../services/experience/experience.service';
import {ExperienceInfoComponent} from '@features/about/components';

@Component({
  selector: 'app-education',
  imports: [
    ExperienceInfoComponent
  ],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationComponent {

  private readonly experienceService= inject(ExperienceService);
  allExperiences =  computed(() => this.experienceService.allExperiences());

}
