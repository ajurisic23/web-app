import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Kod } from '../../servisi/kod';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-iskoristi-kod',
  imports: [FormsModule, CommonModule],
  templateUrl: './iskoristi-kod.html',
  styleUrl: './iskoristi-kod.scss'
})

export class IskoristiKod {

  naziv = '';
  poruka = '';
  greska = '';

  constructor(private kodService: Kod, private router: Router) {}

  iskoristi() {
    this.poruka = '';
    this.greska = '';

    if (!this.naziv) {
      this.greska = 'Popunite polje';
      return;
    }

    this.kodService.iskoristiKod(this.naziv).subscribe({
      next: () => {
        this.poruka = `Kod "${this.naziv}" uspješno iskorišten!`;
        this.naziv = '';
        setTimeout(() => this.router.navigate(['/leaderboard']), 1500);
      },
      error: (err) => {
        this.greska = err.error?.message || 'Greška pri iskorištavanju koda';
      }
    });
  }
}