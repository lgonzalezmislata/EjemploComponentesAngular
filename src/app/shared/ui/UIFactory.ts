import {Type} from '@angular/core';


import {WPanelImpl} from './impl/angular-material/w-panel/w-panel-impl';
import {WButtonImpl} from './impl/angular-material/w-button/w-button-impl';
import {WDividerImpl} from './impl/angular-material/w-divider/w-divider-impl';

import {LColumnsImpl} from './impl/common/l-columns/l-columns-impl';


class UIFactory {

  static getUI() : Type<any>[] {
    return [WPanelImpl,WButtonImpl,WDividerImpl,LColumnsImpl]
  }

}

export default UIFactory;
