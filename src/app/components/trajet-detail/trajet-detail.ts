import { Component, input, output, inject, signal, computed } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { TrajetService } from '../../core/services/trajet.service';
import { Trajet } from '../../models/trajet.model';

@Component({
  imports: [DatePipe],
  selector: 'app-trajet-detail',
  styleUrl: './trajet-detail.css',
  templateUrl: './trajet-detail.html',
})
export class TrajetDetail {
  trajetId = input.required<number>()

  retourListe = output<void>()

  selectedDepartId = signal<number | null>(null)

  selectedArriveeId = signal<number | null>(null)

  points = computed(()=>{ 
    return [...this.trajet()?.pointsArret ?? []].sort((a,b)=>a.ordre-b.ordre)
  })

  departSelectionne = computed(()=>{
    return this.points().find(p => p.id == this.selectedDepartId())??null
  }) 

  arriveesDisponibles = computed(()=>{
    return this.points().filter(p => 
      p.ordre > (this.departSelectionne()?.ordre ?? Infinity)
    )
  })

  private trajetService = inject(TrajetService)

  trajet = signal<Trajet | null>(null)

  loading = signal(false)

  error = signal<String | null>(null)

  ngOnInit(): void{
    this.chargerTrajet()
  }

  chargerTrajet():void{
    this.loading.set(true)
    this.error.set(null)

    this.trajetService.getTrajetById(this.trajetId()).subscribe(()=>{
      next: (data: Trajet)=>{
        this.trajet.set(data)
        this.loading.set(false)
      }
      error: (error: HttpErrorResponse)=>{
        console.log("Erreur lors du chargement du trajet", error)
        this.error.set("Impossible de charger les détails du trajet")
        this.loading.set(false)
      }
    })
  }
  retourner(): void{
    this.retourListe.emit()
  }


  selectionnerDepart(event: Event): void {
  const select = event.target;

  if (!(select instanceof HTMLSelectElement)) {
    return;
  }

  const id = Number(select.value);

  if (!Number.isInteger(id)) {
    this.selectedDepartId.set(null);
    this.selectedArriveeId.set(null);
    return;
  }

  this.selectedDepartId.set(id);
  this.selectedArriveeId.set(null);
}

selectionnerArrivee(event: Event): void {
  const select = event.target;

  if (!(select instanceof HTMLSelectElement)) {
    return;
  }

  const id = Number(select.value);

  const point = this.arriveesDisponibles().find(p => p.id === id);

  if (point) {
    this.selectedArriveeId.set(id);
  } else {
    this.selectedArriveeId.set(null);
  }
}
}
