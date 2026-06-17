import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Kod } from '../../servisi/kod';

@Component({
  selector: 'app-kreiraj-kod',
  imports: [FormsModule, CommonModule],
  templateUrl: './kreiraj-kod.html',
  styleUrl: './kreiraj-kod.scss'
})


export class KreirajKod {

  naziv = '';
  vrijednostXp: number | null = null;
  poruka = '';
  greska = '';

  constructor(private kodService: Kod) {}

  kreiraj() {
    this.poruka = '';
    this.greska = '';

    if (!this.naziv || !this.vrijednostXp) {
      this.greska = 'Popunite sva polja';
      return;
    }

    this.kodService.kreirajKod(this.naziv, this.vrijednostXp).subscribe({
      next: (rezultat) => {
        this.poruka = `Kod "${this.naziv}" uspješno kreiran!`;
        this.naziv = '';
        this.vrijednostXp = null;
      },
      error: (err) => {
        this.greska = err.error?.message || 'Greška pri kreiranju koda';
      }
    });
  }
}