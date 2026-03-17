import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cursos } from './cursos';
import { CursoDetalhe } from './curso-detalhe/curso-detalhe';
import { CursosService } from './service/cursos';




@NgModule({
  declarations: [],
  imports: [
    CommonModule,Cursos,CursoDetalhe
  ],
  exports: [Cursos],
  providers: [CursosService]
})
export class CursosModule { }
