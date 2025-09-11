import { Component } from '@angular/core';
import {CPanel} from '../../../c-panel';
import {MatCardModule} from '@angular/material/card';
@Component({
  selector: 'c-panel',
  imports: [MatCardModule],
  templateUrl: './c-panel-impl.html',
  styleUrl: './c-panel-impl.scss'
})
export class CPanelImpl extends CPanel {

}
