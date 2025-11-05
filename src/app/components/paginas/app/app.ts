import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import UIComponents from '../../ui/UIComponents';
import { Boton } from '../../ui/boton/boton';
import {MatIconModule} from '@angular/material/icon';
import {MatDividerModule} from '@angular/material/divider';
import {MatButtonModule} from '@angular/material/button';
import {CArticulo} from '../../ui/c-articulo/c-articulo';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ...UIComponents.getAll(),Boton,MatButtonModule, MatDividerModule, MatIconModule, CArticulo],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('EjemploComponentesAngular');

  fechaEntrega: Date = new Date('2025-11-04');

  alerta() : void {
    alert('Hola mundo');
  }

}
