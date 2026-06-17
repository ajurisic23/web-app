import { Controller, Post, Body, Session, UseGuards, ForbiddenException } from '@nestjs/common';
import { KodService } from './kod.service';
import { SessionGuard } from '../auth/session.guard';

@Controller('kod')
export class KodController {
  constructor(private readonly kodService: KodService) {}
  @UseGuards(SessionGuard)
  @Post('kreiraj')
  async kreirajKod(
    @Body() body: { naziv: string; vrijednostXp: number },
    @Session() session: Record<string, any>,
  ) {
    if (session.korisnik.uloga !== 'Profesor') {
      throw new ForbiddenException('Samo profesor može kreirati kod');
    }

    return await this.kodService.kreirajKod(
      session.korisnik.id,
      body.naziv,
      body.vrijednostXp,
    );
  }

  @UseGuards(SessionGuard)
  @Post('iskoristi')
  async iskoristiKod(
    @Body() body: { naziv: string },
    @Session() session: Record<string, any>,
  ) {
    if (session.korisnik.uloga !== 'Student') {
      throw new ForbiddenException('Samo student može iskoristiti kod');
    }
    return await this.kodService.iskoristiKod(
      session.korisnik.id,
      body.naziv,
    );
  }
}