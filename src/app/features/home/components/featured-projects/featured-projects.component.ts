import {ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {FeaturedProjectCardComponent} from '@features/home/components';
import {RouterLink} from '@angular/router';
import {PortfolioService} from '@core/services';

@Component({
  selector: 'app-featured-projects',
  imports: [
    FeaturedProjectCardComponent,
    RouterLink
  ],
  templateUrl: './featured-projects.component.html',
  styleUrl: './featured-projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeaturedProjectsComponent {
  portfolioService = inject(PortfolioService);
  featuredProject = computed(()=> this.portfolioService.featuredProjects());


}
