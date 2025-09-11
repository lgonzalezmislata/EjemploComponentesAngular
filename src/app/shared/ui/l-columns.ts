import {Directive, Input} from '@angular/core';


@Directive()
export class LColumns {
  @Input() columns: number = 1;
  @Input() gap: string = "5px";
}
