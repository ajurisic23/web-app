import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth } from '../../servisi/auth.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-prijava',
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './prijava.html',
  styleUrl: './prijava.scss'
})

export class Prijava {
  email = '';
  lozinka = '';
  greska = '';
  constructor(private authService: Auth, private router: Router) {}
  prijaviSe() {
    this.greska = '';
    this.authService.prijava(this.email, this.lozinka).subscribe({
      next: () => {
  window.location.href = '/leaderboard';
},
      error: (err) => {
        this.greska = err.error?.message || 'Pogrešan email ili lozinka';
      }
    });
  }
}