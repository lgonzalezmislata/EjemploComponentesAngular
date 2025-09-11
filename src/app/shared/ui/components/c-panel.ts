import {Directive, Input} from '@angular/core';


@Directive()
export class CPanel {
  @Input() title: String = "";
}
