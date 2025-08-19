import {Component, inject} from '@angular/core';
import {RouterLink} from '@angular/router';
import {GlobalService} from '../../services/global.service';

@Component({
  selector: 'app-page1',
  imports: [
    RouterLink
  ],
  templateUrl: './page1.html',
  styleUrl: './page1.css'
})
export class Page1 {
  public readonly globalService = inject(GlobalService);
}
