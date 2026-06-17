import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Korisnik {

  private apiUrl = 'http://localhost:3000/korisnik';

  constructor(private http: HttpClient) {}

  getProfil(): Observable<any> {
    return this.http.get(`${this.apiUrl}/profil`, { withCredentials: true });
  }

  getLeaderboard(): Observable<any> {
    return this.http.get(`${this.apiUrl}/leaderboard`, { withCredentials: true });
  }
}