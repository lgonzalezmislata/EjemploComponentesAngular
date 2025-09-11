import {Type} from '@angular/core';
import {CPanel} from './c-panel';
import {CButton} from './c-button';

import {CPanelImpl} from './impl/angular-material/c-panel/c-panel-impl';
import {CButtonImpl} from './impl/angular-material/c-button/c-button-impl';


class ComponentsFactory  {
  static getCPanel(): Type<CPanel> {
    return CPanelImpl;
  }

  static getCButton(): Type<CButton> {
    return CButtonImpl;
  }
}

export default ComponentsFactory;
