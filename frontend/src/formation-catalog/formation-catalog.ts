import {Component, inject} from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import {FormationCard} from '../formation-card/formation-card';
import {FormationService} from '../formation-service';

@Component({
  imports: [MatCardModule, FormationCard],
  selector: 'app-formation-catalog',
  styleUrl: './formation-catalog.css',
  templateUrl: './formation-catalog.html',
})
export class FormationCatalog {

  formationService = inject(FormationService);

  formations = this.formationService.getFormations();

}
