import {Component, Input} from '@angular/core';
import {CommonModule} from '@angular/common';

import {WButton} from '../../../w-button';

import {MatButtonModule,MatButtonAppearance} from '@angular/material/button';



@Component({
  selector: 'w-button',
  imports: [MatButtonModule, CommonModule],
  templateUrl: './w-button-impl.html',
  styleUrl: './w-button-impl.scss'
})
export class WButtonImpl extends WButton  {
  @Input() fuente: 'normal' | 'alternativa' | 'peligrosa' | null = null;

  get matButtonAppearance(): "" | MatButtonAppearance {
    switch (this.importancia) {
      case 'primaria':
        return "filled";
      case 'secundaria':
        return 'outlined';
      case 'terciaria':
        return "";
      default:
        throw Error('Importancia no válida' + this.importancia);
    }
  }

  get classFunction(): string {
    switch (this.funcion) {
      case 'normal':
        return "funcion--normal";
      case 'alternativa':
        return 'funcion--alternativa';
      case 'peligrosa':
        return "funcion--peligrosa";
      default:
        throw Error('Función no válida' + this.funcion);
    }
  }

  get fuenteFunction(): string {
    switch (this.fuente) {
      case 'normal':
        return "fuente--serif";
      case 'alternativa':
        return 'fuente--sans-serif';
      case 'peligrosa':
        return "fuente--monospace";
      default:
        return "";
    }
  }

}


