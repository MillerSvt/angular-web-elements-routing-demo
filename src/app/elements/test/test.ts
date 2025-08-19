import {Component, ViewEncapsulation} from '@angular/core';
import {RouterOutlet} from '@angular/router';

@Component({
  imports: [
    RouterOutlet
  ],
  templateUrl: './test.html',
  styleUrl: './test.css',
  encapsulation: ViewEncapsulation.ShadowDom,
})
export class Test {
}
