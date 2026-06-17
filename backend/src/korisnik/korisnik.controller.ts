import { Controller, Get, Session, UseGuards } from '@nestjs/common';
import { KorisnikService } from './korisnik.service';
import { SessionGuard } from '../auth/session.guard';

@Controller('korisnik')
export class KorisnikController {

  constructor(private readonly korisnikService: KorisnikService) {}

  @UseGuards(SessionGuard)
  @Get('profil')
  async getProfil(@Session() session: Record<string, any>) {
    const id = session.korisnik.id;
    return await this.korisnikService.getProfil(id);
  }

  @UseGuards(SessionGuard)
  @Get('leaderboard')
  async getLeaderboard(@Session() session: Record<string, any>) {
    const korisnici = await this.korisnikService.getLeaderboard();
    return {
      prijavljeniKorisnikId: session.korisnik.id,
      korisnici,
    };
  }
}