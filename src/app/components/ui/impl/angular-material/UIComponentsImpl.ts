import {Type} from '@angular/core';

import {WPanelImpl} from './w-panel/w-panel-impl';
import {WButtonImpl} from './w-button/w-button-impl';
import {WDividerImpl} from './w-divider/w-divider-impl';

import {LColumnsImpl} from '../common/l-columns/l-columns-impl';
import {LLandingPageImpl, LLandingPageCabeceraImpl, LLandingPageCuerpoImpl, LLandingPageLateralDerechoImpl, LLandingPageLateralIzquierdoImpl, LLandingPagePieImpl} from '../common/l-landing-page/l-landing-page';



class UIComponentsImpl {

  static getAll() : Type<any>[] {
    return [WPanelImpl,WButtonImpl,WDividerImpl,LColumnsImpl,LLandingPageImpl,LLandingPageCuerpoImpl,LLandingPageCabeceraImpl,LLandingPageLateralIzquierdoImpl,LLandingPageLateralDerechoImpl,LLandingPagePieImpl]
  }

}

export default UIComponentsImpl;
