import {Component, input} from '@angular/core';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle, MatCardTitleGroup} from '@angular/material/card';
import {Formation} from '../model/Formation';
import {MatChip} from '@angular/material/chips';

@Component({
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardTitle,
    MatCardTitleGroup,
    MatChip
  ],
  selector: 'app-formation-card',
  styleUrl: './formation-card.css',
  templateUrl: './formation-card.html',
})
export class FormationCard {

  formationInput = input.required<Formation>();

  protected isAngular(tag: string) {
    return tag === 'Angular';
  }
}
