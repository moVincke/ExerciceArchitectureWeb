import {inject, Service} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {Formation} from './model/Formation';

type FormationResponse = Omit<Formation, 'date'> & { date: string };

@Service()
export class FormationApiService {

  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:8080/api/formations';

  getFormations(): Observable<Formation[]> {
    return this.http.get<FormationResponse[]>(this.baseUrl).pipe(
      map(formations => formations.map(formation => ({
        ...formation,
        date: new Date(formation.date)
      })))
    );
  }

}
