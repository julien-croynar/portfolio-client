import {inject, Injectable, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ExperienceInfoModel} from '../../models/experience-info.model';

@Injectable({
  providedIn: 'root',
})
export class ExperienceService {
  private http = inject(HttpClient);

  public allExperiences = signal<ExperienceInfoModel[]>([]);

  constructor() {
    this.loadExperiences();
  }

  private loadExperiences() {
    this.http.get<ExperienceInfoModel[]>('data/experience-data.json').subscribe({
      next: (data: any) => {
        console.log('✅ JSON chargé :', data);
        if (Array.isArray(data[0])) {
          this.allExperiences.set(data[0]);
        } else {
          this.allExperiences.set(data);
        }
      },
      error: (err) => console.error('❌ Erreur de lecture', err)
    });
  }

}
