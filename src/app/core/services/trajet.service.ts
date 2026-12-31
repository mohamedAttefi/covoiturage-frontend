import { Injectable, inject } from '@angular/core';
import { Trajet } from '../../models/trajet.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn : "root"
})

export class TrajetService {
    private http = inject(HttpClient)
    private apiUrl = "api/trajets"

    getAllTrajets():Observable<Trajet[]>{
        return this.http.get<Trajet[]>(this.apiUrl);
    }

    getTrajetById(id: number):Observable<Trajet>{
        return this.http.get<Trajet>(`${this.apiUrl}/${id}`);
    }
}
