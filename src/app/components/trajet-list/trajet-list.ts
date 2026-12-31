import { Component, inject, output, signal } from '@angular/core';
import { TrajetCard } from '../trajet-card/trajet-card';
import { TrajetService } from '../../core/services/trajet.service';
import { Trajet } from '../../models/trajet.model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [TrajetCard],
  selector: 'app-trajet-list',
  styleUrl: './trajet-list.css',
  templateUrl: './trajet-list.html',
})
export class TrajetList {

  private trajetService = inject(TrajetService)

  trajets = signal<Trajet[]>([])
  loading = signal(false)
  err = signal<String | null>(null);
  voirDetails = output<number>()


  chargerTrajets():void{
    this.loading.set(true);
    this.err.set(null);

    this.trajetService.getAllTrajets().subscribe({
      next:(data:Trajet[]) =>{
        this.trajets.set(data);
        this.loading.set(false);
      },
      error: (error:HttpErrorResponse)=>{
        console.log(error)

        this.err.set("Impossible de charger les trajets.");
        this.loading.set(false);
      }

    })
  }


  afficherDetails(id: number): void {
  this.voirDetails.emit(id)
}
}
