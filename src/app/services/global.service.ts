import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'platform',
})
export class GlobalService {
  public readonly name = Math.random().toString(36).substring(2, 15);
}
