import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Korisnik } from '../../servisi/korisnik.service'; 
import { Auth } from '../../servisi/auth.service'; 

@Component({
  selector: 'app-profil',
  imports: [CommonModule],
  templateUrl: './profil.html',
  styleUrl: './profil.scss'
})
export class Profil implements OnInit {

  korisnik: any = null;
  ucitavanje = true;

  constructor(
    private korisnikService: Korisnik,
    private authService: Auth,
    private router: Router
  ) {}

  ngOnInit() {
    this.korisnikService.getProfil().subscribe({
      next: (podaci) => {
        this.korisnik = podaci;
        this.ucitavanje = false;
      },
      error: () => {
        this.ucitavanje = false;
        this.router.navigate(['/prijava']);
      }
    });
  }

izracunajProgres(): number {
  if (!this.korisnik?.level) return 0;
  const min = this.korisnik.level.xpMin;
  const max = this.korisnik.level.xpMax;
  const trenutni = this.korisnik.ukupniXp;
  return ((trenutni - min) / (max - min)) * 100;
}

}