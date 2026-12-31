import { Component, signal } from '@angular/core';
import { Header } from './components/header/header';
import { TrajetList } from './components/trajet-list/trajet-list';
import { TrajetDetail } from './components/trajet-detail/trajet-detail';

@Component({
  imports: [Header, TrajetList, TrajetDetail],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  selectedTrajetId = signal<number | null>(null)

  afficherDetail(id: number): void{
    this.selectedTrajetId.set(id);
  }

  retournerList(): void{
    this.selectedTrajetId.set(null)
  }

  protected readonly title = signal('covoiturage-frontend');
}
