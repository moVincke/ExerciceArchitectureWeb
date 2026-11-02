import {computed, inject, Service, Signal} from '@angular/core';
import {rxResource} from '@angular/core/rxjs-interop';
import {Observable, tap} from 'rxjs';
import {FormationApiService} from './formation-api-service';
import {NewFormationCommand} from './model/Formation';

@Service()
export class FormationService {

  private formationApiService = inject(FormationApiService);

  private formations = rxResource({
    stream: () => this.formationApiService.getFormations(),
    defaultValue: []
  });

  private formationCount = computed(() => this.formations.hasValue() ? this.formations.value().length : 0);

  getFormations() {
    return this.formations.asReadonly();
  }

  countFormations() {
    return this.formationCount;
  }

  // Doit être appelée dans un contexte d'injection (ex. : initialisation d'un champ de composant)
  getFormation(id: Signal<string>) {
    return rxResource({
      params: () => id(),
      stream: ({params: id}) => this.formationApiService.getFormation(id)
    }).asReadonly();
  }

  create(command: NewFormationCommand): Observable<void> {
    return this.formationApiService.createFormation(command).pipe(
      tap(() => this.formations.reload())
    );
  }

}
