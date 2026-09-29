import {Component, inject, viewChild} from '@angular/core';
import {FormControl, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatChipInputEvent, MatChipsModule} from '@angular/material/chips';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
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
    MatIconModule,
    MatButtonModule,
    MatCardModule
  ],
  providers: [provideNativeDateAdapter()],
  selector: 'app-create-formation',
  styleUrl: './create-formation.css',
  templateUrl: './create-formation.html',
})
export class CreateFormation {

  readonly maxTags = 5;
  formationService = inject(FormationService);
  formDirective = viewChild.required(FormGroupDirective);

  titleControl = new FormControl('', [
    Validators.required,
    Validators.maxLength(100)
  ]);

  descriptionControl = new FormControl('', [
    Validators.required,
    Validators.maxLength(1000)
  ]);

  locationControl = new FormControl('', [
    Validators.required
  ]);

  dateControl = new FormControl<Date | null>(null, [
    Validators.required
  ]);

  tagsControl = new FormControl<string[]>([], {
    nonNullable: true,
    validators: [Validators.maxLength(this.maxTags)]
  });

  form = new FormGroup({
    title: this.titleControl,
    description: this.descriptionControl,
    location: this.locationControl,
    date: this.dateControl,
    tags: this.tagsControl,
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
    const newFormation: Formation = {
      id: crypto.randomUUID(),
      title: this.titleControl.value || '',
      description: this.descriptionControl.value || '',
      location: this.locationControl.value || '',
      date: this.dateControl.value!,
      tags: this.tagsControl.value
    }

    this.formationService.create(newFormation);
    this.formDirective().resetForm();
  }

}
