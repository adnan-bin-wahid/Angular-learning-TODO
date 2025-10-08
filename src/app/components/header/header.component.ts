import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TodosComponent } from '../../todos/todos.component';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',

})
export class HeaderComponent {
  title = signal('My first Angular App');
  title2 = '2'
}
