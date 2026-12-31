import { Component, computed, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Trajet } from '../../models/trajet.model';

@Component({
  imports: [DatePipe],
  selector: 'app-trajet-card',
  styleUrl: './trajet-card.css',
  templateUrl: './trajet-card.html',
})
export class TrajetCard {
  trajet = input.required<Trajet>();

  voirDetails = output<number>();

  points = computed(()=>
  [...this.trajet().pointsArret].sort((a, b)=>a.ordre - b.ordre))

  depart = computed(()=>this.points()[0])

  arrivee = computed(()=>this.points()[this.points().length-1])

  onVoirDetails(): void {
    this.voirDetails.emit(this.trajet().id);
  }
}
