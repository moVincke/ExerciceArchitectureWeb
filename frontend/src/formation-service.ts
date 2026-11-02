import {computed, inject, Service, Signal} from '@angular/core';
import {rxResource} from '@angular/core/rxjs-interop';
import {map, Observable, tap} from 'rxjs';
import {FormationDto, FormationsService} from './api';
import {Formation, NewFormationCommand} from './model/Formation';

function toFormation(formation: FormationDto): Formation {
  return {...formation, date: new Date(formation.date)};
}

/** Formats as yyyy-MM-dd in local time (toISOString would shift the day because of the UTC conversion). */
function toLocalDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

@Service()
export class FormationService {

  private formationsApi = inject(FormationsService);

  private formations = rxResource({
    stream: () => this.formationsApi.getFormations().pipe(
      map(formations => formations.map(toFormation))
    ),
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
      stream: ({params: id}) => this.formationsApi.getFormation(id).pipe(map(toFormation))
    }).asReadonly();
  }

  create(command: NewFormationCommand): Observable<void> {
    return this.formationsApi.createFormation({...command, date: toLocalDateString(command.date)}).pipe(
      map(() => undefined),
      tap(() => this.formations.reload())
    );
  }

}
