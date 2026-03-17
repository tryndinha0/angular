import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { MeuPrimeiro2 } from './meu-primeiro2/meu-primeiro2';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import MeuPrimeiroComponente from './meu-primeiro/primeiro.component';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CursosModule } from './app/cursos/cursos-module';



@NgModule({
  declarations: [],
  imports: [
    MeuPrimeiroComponente,
    MeuPrimeiro2,
    BrowserModule,
    FormsModule,
    CursosModule
  ],
  providers: [
    provideHttpClient(withInterceptorsFromDi())
  ]
})
export class AppModule { }
