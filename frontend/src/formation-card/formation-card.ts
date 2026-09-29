import {Component, input} from '@angular/core';
import {MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle, MatCardTitleGroup} from '@angular/material/card';
import {DatePipe} from '@angular/common';
import {Formation} from '../model/Formation';
import {MatChip} from '@angular/material/chips';

@Component({
  imports: [
    MatCard,
    MatCardContent,
    MatCardHeader,
    MatCardSubtitle,
    MatCardTitle,
    MatCardTitleGroup,
    MatChip,
    DatePipe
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
