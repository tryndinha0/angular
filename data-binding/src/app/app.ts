import { Component, signal } from '@angular/core';
import { DataBindingComponent } from "./data-binding-component/data-binding-component";


@Component({
  selector: 'app-root',
  imports: [DataBindingComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('data-binding');
}
