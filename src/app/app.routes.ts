import { Routes } from '@angular/router';
import {LayoutComponent} from "./layout/layout.component";

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadComponent: () => import('./login/login.page').then(m => m.LoginPage) },
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'home', loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage) },
      { path: 'configuracion', loadComponent: () => import('./pages/configuracion/configuracion.page').then(m => m.ConfiguracionPage) },
      { path: 'registros', loadComponent: () => import('./pages/registros/registros.page').then(m => m.RegistrosPage) },
    ]
  }
];

