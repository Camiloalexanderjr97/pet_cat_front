import { Routes } from '@angular/router';
import { BreedExplorerComponent } from './features/breeds/breed-explorer.component';
import { LoginComponent } from './features/auth/login.component';
import { RegisterComponent } from './features/auth/register.component';
import { ProfileComponent } from './features/profile/profile.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'breeds',
    component: BreedExplorerComponent,
    canActivate: [authGuard],
    title: 'Razas de gatos',
  },
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'register', component: RegisterComponent, title: 'Registro' },
  { path: 'profile', component: ProfileComponent, canActivate: [authGuard], title: 'Perfil de usuario' },
  { path: '**', redirectTo: 'login' },
];
