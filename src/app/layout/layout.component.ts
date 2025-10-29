import {Component, inject} from '@angular/core';
import {
  IonApp, IonButtons,
  IonContent,
  IonHeader, IonIcon,
  IonItem,
  IonList,
  IonMenu, IonMenuButton, IonRouterOutlet,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {UserService} from "../services/UserService";
import {Router, RouterLink} from "@angular/router";
import {MenuController} from "@ionic/angular";

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  standalone: true,
  imports: [
    IonApp,
    IonMenu,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonButtons,
    IonIcon,
    IonRouterOutlet,
    IonMenuButton
  ]
})
export class LayoutComponent {
  private userService = inject(UserService);
  private menuCtrl = inject(MenuController);
  private router = inject(Router);

  public userName: string = '';

  ngOnInit() {
    this.userService.user$.subscribe(user => {
      if (user && user.conductor) {
        this.userName = user.conductor.nombresApellidos;
      }
    });
  }

  async navigate(route: string) {
    await this.menuCtrl.close(); // primero cerramos el menú
    await this.router.navigate([route]); // luego navegamos
  }

  async logout() {
    // Limpiar datos de usuario
    this.userService.logout(); // suponiendo que tienes un método logout en el servicio
    await this.menuCtrl.close();
    await this.router.navigateByUrl('/login');
  }

}
