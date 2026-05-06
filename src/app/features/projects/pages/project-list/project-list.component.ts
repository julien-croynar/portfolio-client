import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {TabsComponent} from "@shared/components";
import {PortfolioService} from '@core/services';
import {TabsModel} from '@core/models';
import {ProjectCarouselComponent} from '@features/projects/components';

@Component({
  selector: 'app-project-list',
  imports: [
    TabsComponent,
    ProjectCarouselComponent
  ],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectListComponent {
  portfolioService = inject(PortfolioService);
  games = computed(() => this.portfolioService.games());
  others = computed(() => this.portfolioService.others());
  apps = computed(() => this.portfolioService.apps());

  activeTab = signal<TabsModel>({title:'Applications',direction: 'APPS'});
  tabList: TabsModel[] = [{
    title:'Applications',
    direction: 'APPS'
  },{
    title:'Jeux Vidéo',
    direction: 'GAMES'
  },{
    title:'Autres',
    direction: 'OTHER'
  }];
}
