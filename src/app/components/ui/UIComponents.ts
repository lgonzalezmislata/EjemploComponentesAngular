import {Type} from '@angular/core';


import UIComponentsImpl from "./impl/bootstrap/UIComponentsImpl";

class UIComponents {
  static getAll() : Type<any>[] {
    return UIComponentsImpl.getAll();
  }
}

export default UIComponents;
