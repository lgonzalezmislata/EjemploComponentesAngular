import {Type} from '@angular/core';


import {WPanelImpl} from './impl/bootstrap/w-panel/w-panel-impl';
import {WButtonImpl} from './impl/bootstrap/w-button/w-button-impl';
import {WDividerImpl} from './impl/bootstrap/w-divider/w-divider-impl';

import {LColumnsImpl} from './impl/common/l-columns/l-columns-impl';


class UIFactory {

  static getUI() : Type<any>[] {
    return [WPanelImpl,WButtonImpl,WDividerImpl,LColumnsImpl]
  }

}

export default UIFactory;
