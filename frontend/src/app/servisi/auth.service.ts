import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private apiUrl = 'http://localhost:3000/auth';

  constructor(private http: HttpClient) {}

  prijava(email: string, lozinka: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/prijava`, { email, lozinka }, { withCredentials: true });
  }

  registracija(podaci: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/registracija`, podaci, { withCredentials: true });
  }

  odjava(): Observable<any> {
    return this.http.post(`${this.apiUrl}/odjava`, {}, { withCredentials: true });
  }
}