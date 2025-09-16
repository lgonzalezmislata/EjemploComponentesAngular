import { Component } from '@angular/core';

import {WPanel} from '../../../w-panel';

import {MatCardModule} from '@angular/material/card';

@Component({
  selector: 'w-panel',
  imports: [MatCardModule],
  templateUrl: './w-panel-impl.html',
  styleUrl: './w-panel-impl.scss'
})
export class WPanelImpl extends WPanel {

}
