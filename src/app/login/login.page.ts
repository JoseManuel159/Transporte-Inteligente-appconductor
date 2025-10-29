import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonButton, IonContent, IonIcon, IonInput, IonItem, IonLabel } from '@ionic/angular/standalone';
import { FormsModule } from "@angular/forms";
import { AuthService } from "../services/auth";
import { UserService } from "../services/UserService";
import { Router } from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    CommonModule,
    IonIcon,
    IonItem,
    IonLabel,
    IonInput,
    FormsModule,
    IonButton
  ]
})
export class LoginPage {
  correo: string = '';
  contrasena: string = '';
  errorMessage: string = '';

  private authService = inject(AuthService);
  private userService = inject(UserService);
  private router = inject(Router);

  constructor() {}

  // Este método se llama cada vez que la página entra en vista
  ionViewWillEnter() {
    this.correo = '';
    this.contrasena = '';
    this.errorMessage = '';
  }

  async login() {
    this.errorMessage = '';
    if (!this.correo || !this.contrasena) {
      this.errorMessage = 'Por favor ingrese correo y contraseña';
      return;
    }

    try {
      const usuario = await this.authService.loginConductor(this.correo, this.contrasena);
      if (usuario) {
        this.userService.setUser(usuario);
        console.log('Usuario:', usuario);
        this.router.navigate(['/home']);
      } else {
        this.errorMessage = 'Correo o contraseña incorrectos';
      }
    } catch (err) {
      console.error(err);
      this.errorMessage = 'Ocurrió un error al iniciar sesión';
    }
  }
}
