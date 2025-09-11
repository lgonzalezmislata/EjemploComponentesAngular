import {Component} from '@angular/core';
import {CommonModule} from '@angular/common';

import {WButton} from '../../../w-button';


@Component({
  selector: 'w-button',
  imports: [CommonModule],
  templateUrl: './w-button-impl.html',
  styleUrl: './w-button-impl.scss'
})
export class WButtonImpl extends WButton {


  get classButton(): string {
    let prefix: string = "btn"
    let nombreFuncion: string;
    let nombreImportancia: string;
    switch (this.funcion) {
      case 'normal':
        nombreFuncion = "-primary";
        break;
      case 'alternativa':
        nombreFuncion = '-warning';
        break;
      case 'peligrosa':
        nombreFuncion = "-danger";
        break;
      default:
        throw Error('Función no válida' + this.funcion);
    }
    switch (this.importancia) {
      case 'primaria':
        nombreImportancia = "";
        break;
      case 'secundaria':
        nombreImportancia = '-outline';
        break;
      case 'terciaria':
        nombreImportancia = "-link";
        break;
      default:
        throw Error('Importancia no válida' + this.importancia);
    }

    return prefix+nombreImportancia+ nombreFuncion ;//prefix + nombreImportancia + nombreFuncion;
  }
}


