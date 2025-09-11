import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import ComponentsFactory from './shared/ui/components/ComponentsFactory';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ComponentsFactory.getCButton(),ComponentsFactory.getCPanel()],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('EjemploComponentesAngular');

  alerta() : void {
    alert('Hola mundo');
  }

}
