import { Component } from '@angular/core';
import { CATEGORIES } from '../../data/game_data';
import {  CategoryCardComponent } from '../../components/category-card/category-card';
import { Storage } from '../../services/storage';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CategoryCardComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  constructor(private storage: Storage) {}
  categories = CATEGORIES;
  streak = 0;
  lastPlayedDate: string | null = null;
  completedDays: string[] = [];
  checkIfAnyGameDoneToday(): boolean {
    return this.categories.some(category =>
      category.games.some(game => game.checked)
    );
  }
  getToday(): string {
  return new Date().toISOString().split('T')[0];
  }
  onGameChanged() {
  const today = new Date().toISOString().split('T')[0];

  if (!this.completedDays.includes(today)) {
    this.completedDays.push(today);
  }

  this.saveData();
  this.calculateStreak();
  }
  calculateStreak() {
  if (this.completedDays.length === 0) {
    this.streak = 0;
    return;
  }

  const days = [...this.completedDays].sort().reverse();

  let streak = 0;
  let current = new Date();

  for (let dayStr of days) {
    const day = new Date(dayStr);

    const diff = Math.floor(
      (current.getTime() - day.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (diff === 0 || diff === 1) {
      streak++;
      current = day;
    } else {
      break;
    }
  }

  this.streak = streak;
}
  saveData() {
  localStorage.setItem('completedDays', JSON.stringify(this.completedDays));
}
  updateStreak() {
  console.log('3 - home');
  const today = this.getToday();
  const doneToday = this.checkIfAnyGameDoneToday();

  if (!doneToday) return;

  if (this.lastPlayedDate === today) return;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split('T')[0];

  if (this.lastPlayedDate === yesterdayStr) {
    this.streak++;
  } else {
    this.streak = 1;
  }

  this.lastPlayedDate = today;
  this.saveStreak();
}
saveStreak() {
  localStorage.setItem('streak', JSON.stringify({
    streak: this.streak,
    lastPlayedDate: this.lastPlayedDate
  }));
}
loadStreak() {
  const data = localStorage.getItem('streak');
  if (data) {
    const parsed = JSON.parse(data);
    this.streak = parsed.streak;
    this.lastPlayedDate = parsed.lastPlayedDate;
  }
}
checkIfStreakBroken() {
  if (this.completedDays.length === 0) return;

  const lastDay = new Date(
    this.completedDays[this.completedDays.length - 1]
  );

  const today = new Date();

  const diff = Math.floor(
    (today.getTime() - lastDay.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diff > 1) {
    this.streak = 0;
  }
}
ngOnInit() {
  const saved = localStorage.getItem('completedDays');

  if (saved) {
    this.completedDays = JSON.parse(saved);
  }

  this.calculateStreak(); // 🔥 SEMPRE roda
}

}
