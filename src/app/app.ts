import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsuarioForms } from './usuario-forms/usuario-forms';

@Component({
  selector: 'app-root',
  imports: [UsuarioForms],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('formulario-usuario');
}
