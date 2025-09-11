import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {CButtonImpl}            from './shared/ui/components/impl/c-button/c-button-impl';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CButtonImpl],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('EjemploComponentesAngular');

  alerta() : void {
    alert('Hola mundo');
  }

}
