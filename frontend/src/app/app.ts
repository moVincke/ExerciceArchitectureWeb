import {Component} from '@angular/core';
import {MatChipsModule} from '@angular/material/chips';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {FormationCatalog} from '../formation-catalog/formation-catalog';
import {CreateFormation} from '../create-formation/create-formation';

@Component({
  imports: [
    MatChipsModule,
    ReactiveFormsModule,
    FormsModule,
    FormationCatalog,
    CreateFormation
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

}
