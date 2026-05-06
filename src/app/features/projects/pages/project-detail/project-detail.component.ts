import {ChangeDetectionStrategy, Component, computed, inject, input} from '@angular/core';
import {PortfolioService} from '@core/services';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {ProjectImageCarouselComponent} from '@features/projects/components';

@Component({
  selector: 'app-project-detail',
  imports: [
    RouterLink,
    RouterLinkActive,
    ProjectImageCarouselComponent
  ],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectDetailComponent {
  projectService = inject(PortfolioService);
  id = input<string>();
  project = computed(() => {
    const id = this.id();
    if(id === undefined) return;
    return this.projectService.getProjectById(id);
  })


}
