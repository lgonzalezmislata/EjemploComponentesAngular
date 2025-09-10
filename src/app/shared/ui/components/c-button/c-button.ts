import { Component, Input  } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatButtonAppearance} from '@angular/material/button';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'c-button',
  imports: [MatButtonModule, CommonModule],
  templateUrl: './c-button.html',
  styleUrl: './c-button.scss'
})
export class CButton {
  @Input() importancia: CButtonImportancia="primaria";
  @Input() funcion: CButtonFuncion="";
  @Input() href?: string;           // Si se proporciona, renderiza <a>
  @Input() onClick?: () => void;    // Si se proporciona, renderiza <button>

  get matButtonAppearance(): "" | MatButtonAppearance {
    switch (this.importancia) {
      case 'primaria':
        return "filled";
      case 'secundaria':
        return 'outlined';
      case 'terciaria':
        return "";
      default:
        return "";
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
        return "funcion--normal";
    }
  }
}

export type CButtonImportancia = 'primaria' | 'secundaria' | 'terciaria' | "";
export type CButtonFuncion = 'normal' | 'alternativa' | 'peligrosa' | "";


