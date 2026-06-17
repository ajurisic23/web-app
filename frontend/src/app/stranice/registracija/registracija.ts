import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../servisi/auth.service';
@Component({
  selector: 'app-registracija',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './registracija.html',
  styleUrl: './registracija.scss'
})
export class Registracija {

  ime = '';
  prezime = '';
  korisnickoIme = '';
  email = '';
  lozinka = '';
  greska = '';
  uspjeh = '';

  constructor(private authService: Auth, private router: Router) {}

  registriraj() {
    this.greska = '';
    this.uspjeh = '';

    const podaci = {
      ime: this.ime,
      prezime: this.prezime,
      korisnickoIme: this.korisnickoIme,
      email: this.email,
      lozinka: this.lozinka,
    };

    this.authService.registracija(podaci).subscribe({
      next: () => {
        this.uspjeh = 'Registracija uspješna! Preusmjeravam na prijavu...';
        setTimeout(() => this.router.navigate(['/prijava']), 1500);
      },
      error: (err) => {
        this.greska = err.error?.message || 'Greška pri registraciji';
      }
    });
  }
}