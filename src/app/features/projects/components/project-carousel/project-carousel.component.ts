import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {ProjectModel} from '@core/models';
import {ProjectCardComponent} from '@features/projects/components';

@Component({
  selector: 'app-project-carousel',
  imports: [
    ProjectCardComponent
  ],
  templateUrl: './project-carousel.component.html',
  styleUrl: './project-carousel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectCarouselComponent {
  projects = input.required<ProjectModel[]>();
}
