import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Kod {

  private apiUrl = 'http://localhost:3000/kod';

  constructor(private http: HttpClient) {}

  kreirajKod(naziv: string, vrijednostXp: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/kreiraj`, { naziv, vrijednostXp }, { withCredentials: true });
  }

  iskoristiKod(naziv: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/iskoristi`, { naziv }, { withCredentials: true });
  }
}