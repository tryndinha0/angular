import { Component, signal } from '@angular/core';
import MeuPrimeiroComponente from "./meu-primeiro/primeiro.component";
import { MeuPrimeiro2 } from './meu-primeiro2/meu-primeiro2';
import { Cursos } from "./app/cursos/cursos";
import { CursosModule } from './app/cursos/cursos-module';

@Component({
  selector: 'app-root',
  imports: [MeuPrimeiroComponente, MeuPrimeiro2, CursosModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular');
}
