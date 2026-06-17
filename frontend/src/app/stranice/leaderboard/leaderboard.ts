import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Korisnik } from '../../servisi/korisnik.service'; 

@Component({
  selector: 'app-leaderboard',
  imports: [CommonModule],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss'
})

export class Leaderboard implements OnInit {
  korisnici: any[] = [];
  prijavljeniId: number | null = null;
  ucitavanje = true;

  constructor(private korisnikService: Korisnik, private router: Router) {}

  ngOnInit() {
    this.korisnikService.getLeaderboard().subscribe({
      next: (rezultat) => {
        this.korisnici = rezultat.korisnici;
        this.prijavljeniId = rezultat.prijavljeniKorisnikId;
        this.ucitavanje = false;
      },
      error: () => {
        this.ucitavanje = false;
        this.router.navigate(['/prijava']);
      }
    });
  }

  jePrijavljeni(id: number): boolean {
    return id === this.prijavljeniId;
  }
}