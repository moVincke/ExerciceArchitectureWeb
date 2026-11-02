import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {Formation, NewFormationCommand} from './model/Formation';

type FormationResponse = Omit<Formation, 'date'> & { date: string };

type NewFormationRequest = Omit<NewFormationCommand, 'date'> & { date: string };

function toFormation(formation: FormationResponse): Formation {
  return {...formation, date: new Date(formation.date)};
}

/** Formats as yyyy-MM-dd in local time (toISOString would shift the day because of the UTC conversion). */
function toLocalDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

@Service()
export class FormationApiService {

  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:8080/api/formations';

  getFormations(): Observable<Formation[]> {
    return this.http.get<FormationResponse[]>(this.baseUrl).pipe(
      map(formations => formations.map(toFormation))
    );
  }

  getFormation(id: string): Observable<Formation> {
    return this.http.get<FormationResponse>(`${this.baseUrl}/${id}`).pipe(
      map(toFormation)
    );
  }

  createFormation(command: NewFormationCommand): Observable<void> {
    const request: NewFormationRequest = {...command, date: toLocalDateString(command.date)};
    return this.http.post<void>(this.baseUrl, request);
  }

}
