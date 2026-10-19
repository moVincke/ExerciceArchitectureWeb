import {computed, inject, Service, signal} from '@angular/core';
import {map, Observable, switchMap} from 'rxjs';
import {FormationApiService} from './formation-api-service';
import {Formation, NewFormationCommand} from './model/Formation';

@Service()
export class FormationService {

  private formationApiService = inject(FormationApiService);

  private formations = signal<Formation[]>([]);

  private formationCount = computed(() => this.formations().length);

  constructor() {
    this.loadFormations().subscribe();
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

  create(command: NewFormationCommand): Observable<void> {
    return this.formationApiService.createFormation(command).pipe(
      switchMap(() => this.loadFormations())
    );
  }

  private loadFormations(): Observable<void> {
    return this.formationApiService.getFormations().pipe(
      map(formations => this.formations.set(formations))
    );
  }

}
