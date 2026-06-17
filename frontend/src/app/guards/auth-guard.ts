import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Korisnik } from '../servisi/korisnik.service';
import { catchError, map, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private korisnikService: Korisnik, private router: Router) {}

  canActivate() {
    return this.korisnikService.getProfil().pipe(
      map(() => true),
      catchError(() => {
        this.router.navigate(['/prijava']);
        return of(false);
      })
    );
  }
}