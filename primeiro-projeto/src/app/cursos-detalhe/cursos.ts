import { Component } from '@angular/core';
import { cursosServices } from '../services/cursos';

@Component({
  selector: 'app-cursos',
  templateUrl: './cursos.html',
  styleUrl: './cursos.css'
})
export class Cursos {
  nomePortal: string;
  nomeCursos: string [];


  constructor(private cursosServices: cursosServices){
    this.nomePortal ='https://youtube.com/'
    this.nomeCursos = cursosServices.getCursos();
  }
}
