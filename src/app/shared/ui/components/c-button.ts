import {Directive, Input} from '@angular/core';


@Directive()
export class CButton {
  @Input() importancia: CButtonImportancia = "primaria";
  @Input() funcion: CButtonFuncion = "normal";
  @Input() href?: string;
  @Input() accion?: () => void;
}

export type CButtonImportancia = 'primaria' | 'secundaria' | 'terciaria';
export type CButtonFuncion = 'normal' | 'alternativa' | 'peligrosa';
