import { Component } from '@angular/core';

@Component({
  selector: 'app-data-binding',
  imports: [],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.scss',
})
export class DataBinding {

  url = 'https://youtube.com'
  cursoAngular = true;
  urlImagem = 'http://lorempixel.com.br/500/400/?1'
  valorAtual: string = ''
  valorSalvo: string = ''
  isMouseOver: boolean = false

  onKeyUp(evento: KeyboardEvent){
    console.log((<HTMLInputElement>evento.target).value)
    this.valorAtual = (<HTMLInputElement>evento.target).value
  }

  getValor(){
    return 1;
  }

  getCurtirCurso(){
    return true
  }

  botaoClicado(){
    alert('Clicou!')
  }
  salvarValor(valor: string){
    this.valorSalvo = valor
  }

  OnMouseOverOut(){
    this.isMouseOver = !this.isMouseOver
  }
}
