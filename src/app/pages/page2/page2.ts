import {Component, inject} from '@angular/core';
import {RouterLink} from "@angular/router";
import {LocalService} from '../../services/local.service';

@Component({
  selector: 'app-page2',
    imports: [
        RouterLink
    ],
  templateUrl: './page2.html',
  styleUrl: './page2.css'
})
export class Page2 {
  public readonly localService = inject(LocalService);
}
