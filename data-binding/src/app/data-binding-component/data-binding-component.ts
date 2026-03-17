import { Component } from '@angular/core';

@Component({
  selector: 'app-data-binding-component',
  imports: [],
  templateUrl: './data-binding-component.html',
  styleUrl: './data-binding-component.scss',
})
export class DataBindingComponent {
  url: string = 'http://loiane.com';
  cursoAngular: boolean = true
  urlImagem = "https://picsum.photos/400/200"

  getValor(){
    return 1
  }

  getCurtirCurso(){
    return true
  }
}
