import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {EducationComponent,ExperienceComponent,SkillsDetailsComponent,PersonalOverviewComponent} from '../../components';
import {FormsModule} from '@angular/forms';
import {TabsModel} from '@core/models';
import {TabsComponent} from '@shared/components';

@Component({
  selector: 'app-about-page',
  imports: [
    EducationComponent,
    ExperienceComponent,
    SkillsDetailsComponent,
    PersonalOverviewComponent,
    FormsModule,
    TabsComponent
  ],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPageComponent {
  activeTab = signal<TabsModel>({title:'Formation',direction: 'education'});
  tabList: TabsModel[] = [{
    title:'Formation',
    direction: 'education'
  },{
    title:'Experiences',
    direction: 'experience'
  },{
    title:'Compétences',
    direction: 'skills'
  },{
    title:'Profil',
    direction: 'info'
  }];

}
