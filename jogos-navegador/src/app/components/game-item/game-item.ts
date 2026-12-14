import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Game } from '../../models/game_model';
import { MatCheckbox } from "@angular/material/checkbox";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-game-item',
  imports: [MatCheckbox,FormsModule],
  templateUrl: './game-item.html',
  styleUrl: './game-item.css',
})
export class GameItem {
  @Input() game!: Game;
  @Output() changed = new EventEmitter<void>();

onToggle() {
  console.log('1 - game item');
  this.changed.emit();
}
}
