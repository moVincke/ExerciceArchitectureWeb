import {Component} from '@angular/core';
import {MatChipsModule} from '@angular/material/chips';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {FormationCatalog} from '../formation-catalog/formation-catalog';

@Component({
  imports: [
    MatChipsModule,
    ReactiveFormsModule,
    FormsModule,
    FormationCatalog
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

}
