import {ChangeDetectionStrategy, Component, input, OnDestroy} from '@angular/core';
import {ProjectModel} from '@core/models';
import {SlicePipe} from '@angular/common';
import {ProjectImageCarouselComponent} from '@features/projects/components';

@Component({
  selector: 'app-project-card',
  imports: [
    SlicePipe,
    ProjectImageCarouselComponent
  ],
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class ProjectCardComponent implements OnDestroy {

  project = input.required<ProjectModel>();
  private slideInterval: any;
  ngOnDestroy(): void {
    this.stopSlideshow();
  }



  stopSlideshow(): void {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }
}
