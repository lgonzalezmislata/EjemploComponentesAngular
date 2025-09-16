import { Component } from '@angular/core';

import {WDivider} from '../../../w-divider';

import {MatDividerModule} from '@angular/material/divider';


@Component({
  selector: 'w-divider',
  imports: [MatDividerModule],
  templateUrl: './w-divider-impl.html',
  styleUrl: './w-divider-impl.scss'
})
export class WDividerImpl extends WDivider {

}
