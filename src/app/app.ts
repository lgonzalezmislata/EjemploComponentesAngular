import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {CButton}            from './shared/ui/components/c-button/c-button';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CButton],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('EjemploComponentesAngular');

  alerta() : void {
    alert('Hola mundo');
  }

}
