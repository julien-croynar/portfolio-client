import { Routes } from '@angular/router';
import {HomePageComponent} from './features/home/home-page/home-page.component';
import {ProjectListComponent} from './features/projects/pages/project-list/project-list.component';
import {ProjectDetailComponent} from './features/projects/pages/project-detail/project-detail.component';
import {AboutPageComponent} from './features/about/page/about-page/about-page.component';
import {ContactPageComponent} from './features/contact/page/contact-page/contact-page.component';

export const routes: Routes = [{
  path:'',
  redirectTo:'home',
  pathMatch:'full'
},{
  path:'home',
  component:HomePageComponent,
  pathMatch:'full'
},{
  path:'projects',
  children:[{
    path:'',
    component: ProjectListComponent,
    pathMatch:'full'
  },{
    path:':id',
    component:ProjectDetailComponent
  }]
},{
  path:'about',
  component:AboutPageComponent,
  pathMatch:'full'
},{
  path:'contact',
  component:ContactPageComponent,
  pathMatch:'full'
}];
