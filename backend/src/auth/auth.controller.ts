import { Controller, Post, Body, Session, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  
  @Post('registracija')
  async registracija(
    @Body() body: { ime: string; prezime: string; korisnickoIme: string; email: string; lozinka: string },
    @Session() session: Record<string, any>,
  ) {
    const rezultat = await this.authService.registracija(
      body.ime,
      body.prezime,
      body.korisnickoIme,
      body.email,
      body.lozinka,
    );
    return rezultat;
  }

  @Post('prijava')
  async prijava(
    @Body() body: { email: string; lozinka: string },
    @Session() session: Record<string, any>,
  ) {
    const korisnik = await this.authService.prijava(body.email, body.lozinka);
    session.korisnik = korisnik;
    return { poruka: 'Prijava uspješna', korisnik };
  }

  @Post('odjava')
  async odjava(@Session() session: Record<string, any>) {
    session.destroy();
    return { poruka: 'Odjava uspješna' };
  }
}