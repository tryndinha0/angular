import { Component } from '@angular/core';
import { CursoDetalhe } from "./curso-detalhe/curso-detalhe";
import { CommonModule } from '@angular/common';

import { CursosService } from './service/cursos';

@Component({
  selector: 'app-cursos', // tag para ser usado no html
  imports: [CursoDetalhe, CommonModule],
  templateUrl: './cursos.html',
  styleUrl: './cursos.scss',
})
export class Cursos {
  nomePortal: string;

  cursos: string[] = [];
  constructor(private CursosService: CursosService){
    this.nomePortal = "https://youtube.com "
    this.cursos = this.CursosService.getCursos(); // a lista de curso recebe os cursos da camada de service

  }
}
