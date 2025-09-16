import {Directive, Input} from '@angular/core';


@Directive()
export class WPanel {
  @Input() title: String = "";
}
