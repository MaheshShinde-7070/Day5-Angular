import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {ReactiveForm} from '../Components/reactive-form/reactive-form';
import { TemplateFormComponent } from '../Components/template-form/template-form';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
  ReactiveForm,
  TemplateFormComponent
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Day5-Angular');
}
