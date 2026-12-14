import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class cursosServices {
  constructor(){}
  getCursos(){
    return ['java','angular','c++']
  }
}
