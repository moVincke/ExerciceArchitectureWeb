import {Component, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {FormationService} from '../formation-service';
import {Formation} from '../model/Formation';

@Component({
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  selector: 'app-create-formation',
  styleUrl: './create-formation.css',
  templateUrl: './create-formation.html',
})
export class CreateFormation {

  formationService = inject(FormationService);

  titleControl = new FormControl('', [
    Validators.required,
    Validators.maxLength(100)
  ]);

  form = new FormGroup({
    title : this.titleControl,
  });

  createFormation() {
    const newFormation:Formation = {
      id: 'fef47c45-2bc4-417d-982e-fc8f7cc8596d',
      title: this.titleControl.value || '',
      description: 'Description de la formation',
      tags: ['tag1', 'tag2']
    }

    this.formationService.create(newFormation);
  }

}
