import { Component, Input  } from '@angular/core';
import {CommonModule} from '@angular/common';

import {CButton, CButtonFuncion, CButtonImportancia} from '../../c-button';

import {MatButtonModule,MatButtonAppearance} from '@angular/material/button';



@Component({
  selector: 'c-button',
  imports: [MatButtonModule, CommonModule],
  templateUrl: './c-button-impl.html',
  styleUrl: './c-button-impl.scss'
})
export class CButtonImpl extends CButton  {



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
}


