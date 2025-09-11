import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import UIFactory from './shared/ui/UIFactory';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ...UIFactory.getUI()],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('EjemploComponentesAngular');



  alerta() : void {
    alert('Hola mundo');
  }

}
