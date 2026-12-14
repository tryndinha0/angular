import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Category } from '../../models/category_model';
import { MatCard, MatCardTitle } from "@angular/material/card";
import { GameItem } from "../game-item/game-item";

@Component({
  selector: 'app-category-card',
  templateUrl: './category-card.html',
  styleUrls: ['./category-card.css'],
  imports: [MatCard, MatCardTitle, GameItem]
})
export class CategoryCardComponent {
  @Input() category!: Category;
  @Output() gameChanged = new EventEmitter<void>();

  onGameChanged() {
    console.log('2 - category');
    this.gameChanged.emit();
  }
}
