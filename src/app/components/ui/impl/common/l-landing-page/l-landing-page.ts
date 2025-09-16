import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';
import {LLandingPage, LLandingPageCabecera, LLandingPageCuerpo, LLandingPageLateralDerecho, LLandingPageLateralIzquierdo, LLandingPagePie} from '../../../l-landing-page';

@Component({
  selector: 'l-landing-page',
  imports: [CommonModule],
  templateUrl: './l-landing-page.html',
  styleUrl: './l-landing-page.scss'
})
export class LLandingPageImpl extends LLandingPage {

}


@Component({
  selector: 'l-landing-page-cabecera',
  imports: [CommonModule],
  template: '<div style="grid-area: cabecera"><ng-content></ng-content></div>',
  host: { 'style': 'display: contents;' }
})
export class LLandingPageCabeceraImpl extends LLandingPageCabecera{}

@Component({
  selector: 'l-landing-page-lateral-izquierdo',
  imports: [CommonModule],
  template: '<div style="grid-area: lateral-izquierdo"><ng-content></ng-content></div>',
  host: { 'style': 'display: contents;' }
})
export class LLandingPageLateralIzquierdoImpl extends LLandingPageLateralIzquierdo{}

@Component({
  selector: 'l-landing-page-cuerpo',
  imports: [CommonModule],
  template: '<div style="grid-area: cuerpo"><ng-content></ng-content></div>',
  host: { 'style': 'display: contents;' }
})
export class LLandingPageCuerpoImpl extends LLandingPageCuerpo{}

@Component({
  selector: 'l-landing-page-lateral-derecho',
  imports: [CommonModule],
  template: '<div style="grid-area: lateral-derecho"><ng-content></ng-content></div>',
  host: { 'style': 'display: contents;' }
})
export class LLandingPageLateralDerechoImpl extends LLandingPageLateralDerecho{}

@Component({
  selector: 'l-landing-page-pie',
  imports: [CommonModule],
  template: '<div style="grid-area: pie"><ng-content></ng-content></div>',
  host: { 'style': 'display: contents;' }
})
export class LLandingPagePieImpl extends LLandingPagePie{}
