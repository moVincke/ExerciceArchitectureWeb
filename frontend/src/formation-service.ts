import {computed, inject, Service, signal} from '@angular/core';
import {FormationApiService} from './formation-api-service';
import {Formation} from './model/Formation';

@Service()
export class FormationService {

  private formationApiService = inject(FormationApiService);

  private formations = signal<Formation[]>([]);

  private formationCount = computed(() => this.formations().length);

  constructor() {
    this.formationApiService.getFormations()
      .subscribe(formations => this.formations.set(formations));
  }

  getFormations() {
    return this.formations.asReadonly();
  }

  countFormations() {
    return this.formationCount;
  }

  getFormation(id: string): Formation | undefined {
    return this.formations().find(formation => formation.id === id);
  }

  create(formation: Formation) {
    this.formations.update(formations => [...formations, formation]);
  }

}
