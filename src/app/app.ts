import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import UIComponents from './shared/ui/UIComponents';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ...UIComponents.getAll()],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('EjemploComponentesAngular');



  alerta() : void {
    alert('Hola mundo');
  }

}
