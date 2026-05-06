import {computed, inject, Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {SkillModel} from '../../models/skill.model';

@Injectable({
  providedIn: 'root',
})
export class SkillService {
  private http = inject(HttpClient);

  public allSkills = signal<SkillModel[]>([]);
  public featuredSkills = computed(() => {
    const projects = this.allSkills();
    if(projects.length < 7){
      return [];
    }

    return projects.slice(0,7);
  });

  constructor() {
    this.loadSkills();
  }

  private loadSkills() {
    this.http.get<SkillModel[]>('data/skills-data.json').subscribe({
      next: (data: any) => {
        console.log('✅ JSON chargé :', data);
        if (Array.isArray(data[0])) {
          this.allSkills.set(data[0]);
        } else {
          this.allSkills.set(data);
        }
      },
      error: (err) => console.error('❌ Erreur de lecture', err)
    });
  }


}
