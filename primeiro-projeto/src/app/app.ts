import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import MeuPrimeiroComponent from './meu-primeiro/meu-primeiro';
import { MeuPrimeiro2 } from "./meu-primeiro-2/meu-primeiro-2";
import { CursosModule } from './cursos-detalhe/cursos-module';
import { Cursos } from "./cursos-detalhe/cursos";

@Component({
  selector: 'app-root',
  imports: [Cursos],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('primeiro-projeto');
}
