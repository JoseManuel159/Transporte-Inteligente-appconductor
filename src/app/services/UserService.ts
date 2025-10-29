// src/app/services/user.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private userData = new BehaviorSubject<any>(null); // información del conductor
  user$ = this.userData.asObservable();

  setUser(user: any) {
    this.userData.next(user);
  }

  getUser() {
    return this.userData.getValue();
  }

  logout() {
    // Limpiar BehaviorSubject
    this.userData.next(null);
    // Limpiar almacenamiento local
    localStorage.removeItem('user');
  }
}
