import {Component, inject, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader, IonIcon,
  IonMenuButton,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import {UserService} from "../../services/UserService";

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButtons, IonMenuButton]
})
export class HomePage implements OnInit {

  linea: number | null = null;

  private userService = inject(UserService);

  ngOnInit() {
    const user = this.userService.getUser();
    if (user && user.linea) {
      this.linea = user.linea; // ✅ ahora sí obtiene la línea correcta
    }
  }


}
