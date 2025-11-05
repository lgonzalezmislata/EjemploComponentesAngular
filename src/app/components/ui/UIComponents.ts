import {Type} from '@angular/core';


import UIComponentsImpl from "./impl/angular-material/UIComponentsImpl";

class UIComponents {
  static getAll() : Type<any>[] {
    return UIComponentsImpl.getAll();
  }
}

export default UIComponents;
