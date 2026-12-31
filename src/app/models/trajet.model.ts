import { Conducteur } from './conducteur.model';
import { Vehicule } from './vehicule.model';
import { PointArret } from './point-arret.model';

export type StatutTrajet = 'PLANIFIE' | 'EN_COURS' | 'TERMINE' | 'COMPLET' | 'ANNULE';

export interface Trajet {
  id: number;
  dateDepart: string;
  heureDepart: string;
  placesRestantes: number;
  statut: StatutTrajet;

  conducteur: Conducteur;
  vehicule: Vehicule;
  pointsArret: PointArret[];
}