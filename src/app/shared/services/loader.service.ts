import { Injectable } from '@angular/core';
import { Ipost } from '../models/post';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {

  constructor() { }

  emitLoadingStatus:BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
  emitLoadingStatus$:Observable<boolean> = this.emitLoadingStatus.asObservable()

LoadingSatus(flag:boolean){
  this.emitLoadingStatus.next(flag)
}

}
