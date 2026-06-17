import { Routes } from '@angular/router';
import { Prijava } from './stranice/prijava/prijava';
import { Registracija } from './stranice/registracija/registracija';
import { Profil } from './stranice/profil/profil';
import { Leaderboard } from './stranice/leaderboard/leaderboard';
import { AuthGuard } from './guards/auth-guard';
import { KreirajKod } from './stranice/kreiraj-kod/kreiraj-kod';
import { IskoristiKod } from './stranice/iskoristi-kod/iskoristi-kod';

export const routes: Routes = [
  { path: '', redirectTo: '/leaderboard', pathMatch: 'full' },
  { path: 'prijava', component: Prijava },
  { path: 'registracija', component: Registracija },
  { path: 'profil', component: Profil },
  { path: 'leaderboard', component: Leaderboard, canActivate: [AuthGuard]},
  { path: 'kreiraj', component: KreirajKod, canActivate:[AuthGuard] },
  { path: 'iskoristi', component: IskoristiKod, canActivate:[AuthGuard] },

];
