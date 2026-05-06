import { ChangeDetectionStrategy, Component } from '@angular/core';
import {HeroComponent,AboutSummaryComponent,FeaturedProjectsComponent,SkillsOverviewComponent} from '@features/home/components';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroComponent,
    AboutSummaryComponent,
    FeaturedProjectsComponent,
    SkillsOverviewComponent
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {}
