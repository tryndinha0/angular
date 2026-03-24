import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { JogoService } from './services/jogo';
import { Jogo } from './models/jogo.model';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})


export class App {
  protected readonly title = signal('roleta-games');
 jogoSorteado: Jogo | null = null;
  carregando = false;
  erro: string | null = null;

  constructor(private jogoService: JogoService, private cdr: ChangeDetectorRef) {}

  rodarRoleta() {
    this.carregando = true;
    this.erro = null;
    // Removi o console.log para limpar, mas o importante é o que vem abaixo:

    this.jogoService.sortearJogo().subscribe({
      next: (jogo) => {
        // ESSA LINHA É A CHAVE:
        this.jogoSorteado = jogo;
        this.carregando = false; // Isso faz o botão voltar ao normal
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.erro = 'Erro ao conectar com o servidor.';
        this.carregando = false;
        this.cdr.detectChanges();
        console.error(err);
      }
    });
  }
}
