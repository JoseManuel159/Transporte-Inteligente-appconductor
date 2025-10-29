import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonButtons, IonContent, IonHeader, IonMenuButton, IonTitle, IonToolbar } from '@ionic/angular/standalone';
import {UserService} from "../../services/UserService";

@Component({
  selector: 'app-registros',
  templateUrl: './registros.page.html',
  styleUrls: ['./registros.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton]
})
export class RegistrosPage implements OnInit {
  private userService = inject(UserService);

  conductor: any = {};
  unidad: any = {};

  ngOnInit() {
    this.userService.user$.subscribe(user => {
      if (user) {
        this.conductor = user.conductor || {};
        this.unidad = user.unidad || {};
      }
    });
  }
}
