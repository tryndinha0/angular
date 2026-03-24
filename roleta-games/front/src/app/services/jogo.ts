import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Jogo } from '../models/jogo.model';

@Injectable({
  providedIn: 'root',
})
export class JogoService {
private apiUrl = 'http://localhost:8080/random';

  constructor(private http: HttpClient) { }

  sortearJogo(): Observable<Jogo> {
    return this.http.get<Jogo>(this.apiUrl);
  }
}
