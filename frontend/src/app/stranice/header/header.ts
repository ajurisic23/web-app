import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { Korisnik } from '../../servisi/korisnik.service';
import { Auth } from '../../servisi/auth.service'; 

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header implements OnInit {

  korisnik: any = null;

  constructor(
    private korisnikService: Korisnik,
    private authService: Auth,
    private router: Router
  ) {}

  ngOnInit() {
    this.korisnikService.getProfil().subscribe({
      next: (podaci) => {
        this.korisnik = podaci;
      },
      error: () => {
        this.korisnik = null;
      }
    });
  }

  odjava() {
  this.authService.odjava().subscribe(() => {
    window.location.href = '/prijava';
  });
}

  jeProfesor(): boolean {
    return this.korisnik?.tipKorisnika?.naziv === 'Profesor';
  }

  jeStudent(): boolean {
    return this.korisnik?.tipKorisnika?.naziv === 'Student';
  }

}