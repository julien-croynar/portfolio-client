import {ChangeDetectionStrategy, Component, computed, input, signal} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import {MediaItem} from '@core/models';

@Component({
  selector: 'app-project-image-carousel',
  imports: [
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './project-image-carousel.component.html',
  styleUrl: './project-image-carousel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectImageCarouselComponent {
  medias = input.required<MediaItem[]>();
  id = input<String>();
  currentImageIndex = signal<number>(0);
  private slideInterval: any;

  currentMedia = computed(() => {
    const medias = this.medias();
    if (!medias || medias.length === 0) return null;

    return medias[this.currentImageIndex()];
  });
  ngOnDestroy(): void {
    this.stopSlideshow();
  }

  startSlideshow(): void {
    this.slideInterval = setInterval(() => {
      this.nextImage();
    }, 3500);
  }

  stopSlideshow(): void {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  nextImage() {
    this.currentImageIndex.update(value => {
      const length = this.medias()?.length || 1;
      return (value + 1) % length;
    });
  }

  prevImage(): void {
    this.currentImageIndex.update(value => {
      const length = this.medias()?.length || 1;
      return (value - 1 + length) % length;
    });
  }

  onManualNavigation(): void {
    this.stopSlideshow();
  }

}
