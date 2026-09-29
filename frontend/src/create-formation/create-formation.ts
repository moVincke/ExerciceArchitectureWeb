import {Component, inject} from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatChipInputEvent, MatChipsModule} from '@angular/material/chips';
import {MatIconModule} from '@angular/material/icon';
import {provideNativeDateAdapter} from '@angular/material/core';
import {FormationService} from '../formation-service';
import {Formation} from '../model/Formation';

@Component({
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatChipsModule,
    MatIconModule
  ],
  providers: [provideNativeDateAdapter()],
  selector: 'app-create-formation',
  styleUrl: './create-formation.css',
  templateUrl: './create-formation.html',
})
export class CreateFormation {

  readonly maxTags = 5;

  formationService = inject(FormationService);

  titleControl = new FormControl('', [
    Validators.required,
    Validators.maxLength(100)
  ]);

  locationControl = new FormControl('', [
    Validators.required
  ]);

  // Une date invalide saisie au clavier est signalée par l'erreur "matDatepickerParse"
  dateControl = new FormControl<Date | null>(null, [
    Validators.required
  ]);

  // Validators.maxLength fonctionne aussi sur les tableaux (il vérifie .length)
  tagsControl = new FormControl<string[]>([], {
    nonNullable: true,
    validators: [Validators.maxLength(this.maxTags)]
  });

  form = new FormGroup({
    title : this.titleControl,
    location : this.locationControl,
    date : this.dateControl,
    tags : this.tagsControl,
  });

  addTag(event: MatChipInputEvent) {
    const tag = (event.value || '').trim();
    if (tag && !this.tagsControl.value.includes(tag)) {
      this.tagsControl.setValue([...this.tagsControl.value, tag]);
    }
    event.chipInput.clear();
  }

  removeTag(tag: string) {
    this.tagsControl.setValue(this.tagsControl.value.filter(t => t !== tag));
  }

  createFormation() {
    const newFormation:Formation = {
      id: crypto.randomUUID(),
      title: this.titleControl.value || '',
      description: 'Description de la formation',
      location: this.locationControl.value || '',
      date: this.dateControl.value!,
      tags: this.tagsControl.value
    }

    this.formationService.create(newFormation);
  }

}
