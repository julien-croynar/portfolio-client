import {computed, inject, Injectable, signal} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProjectModel } from '@core/models';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private http = inject(HttpClient);

  public allProjects = signal<ProjectModel[]>([]);
  public featuredProjects = computed(() => {
    const projects = this.allProjects();
    if(projects.length < 3){
      return [];
    }

    return projects.slice(0,3);
  });
  public games = computed(() => this.allProjects().filter(project => project.category === "GAMES"));
  public apps = computed(() => this.allProjects().filter(project => project.category === "APPS"));
  public others = computed(() => this.allProjects().filter(project => project.category === "OTHER"));

  constructor() {
    this.loadProjects();
  }

  private loadProjects() {
    this.http.get<ProjectModel[]>('data/portfolio-data.json').subscribe({
      next: (data: any) => {
        console.log('✅ JSON chargé :', data);
        if (Array.isArray(data[0])) {
          this.allProjects.set(data[0]);
        } else {
          this.allProjects.set(data);
        }
      },
      error: (err) => console.error('❌ Erreur de lecture', err)
    });
  }

  public getProjectById(id:string){
    return this.allProjects().find(project => project.id ===id);
  }
}
