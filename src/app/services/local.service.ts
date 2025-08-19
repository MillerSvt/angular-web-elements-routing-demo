import {Injectable} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LocalService {
  public readonly name = Math.random().toString(36).substring(2, 15);
}
