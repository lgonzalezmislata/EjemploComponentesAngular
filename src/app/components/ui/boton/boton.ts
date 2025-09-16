import {Component, EventEmitter, Input, Output} from '@angular/core';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'boton',
  imports: [CommonModule],
  templateUrl: './boton.html',
  styleUrl: './boton.scss'
})
export class Boton  {
  @Input() funcion:'normal' | 'alternativa' | 'peligrosa'='normal';
  @Input() href:string="";
  @Output() onClick = new EventEmitter<void>();

  funcionClass():string{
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

  handleOnClick(): void {
    this.onClick.emit();
  }

}

