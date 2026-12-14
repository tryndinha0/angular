import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Cursos } from './cursos';
import { cursosServices } from '../services/cursos';



@NgModule({
  declarations: [  ],
  imports: [
    CommonModule
  ],
  providers: [
    cursosServices
  ]
})
export class CursosModule { }
