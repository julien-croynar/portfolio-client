import {ChangeDetectionStrategy, Component, computed, inject, input} from '@angular/core';
import {ProjectModel} from '@core/models';
import {Router} from '@angular/router';
import {ProjectImageCarouselComponent} from '@features/projects/components';

@Component({
  selector: 'app-featured-project-card',
  imports: [
    ProjectImageCarouselComponent
  ],
  templateUrl: './featured-project-card.component.html',
  styleUrl: './featured-project-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeaturedProjectCardComponent {
  router = inject(Router);
  project = input.required<ProjectModel>();
  media = computed(() => this.project().medias[0]);

  redirectToProject(){

  }

}
