import {ChangeDetectionStrategy, Component, input, model} from '@angular/core';
import {TabsModel} from '../../../core/models/tabs.model';

@Component({
  selector: 'app-tabs',
  imports: [],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsComponent {
  tabList = input.required<TabsModel[]>();
  activeTab = model<TabsModel>();

  onTabClick(model:TabsModel){
    this.activeTab.set(model);
  }
}
