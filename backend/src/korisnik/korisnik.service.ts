import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Korisnik } from '../entiteti/korisnik/korisnik.entity';

@Injectable()
export class KorisnikService {

  constructor(
    @InjectRepository(Korisnik)
    private korisnikRepository: Repository<Korisnik>,
  ) {}

  async getProfil(id: number) {
    return await this.korisnikRepository.findOne({
      where: { id },
      relations: ['tipKorisnika', 'level'],
      select: {
        id: true,
        ime: true,
        prezime: true,
        korisnickoIme: true,
        email: true,
        ukupniXp: true,
        tipKorisnika: { id: true, naziv: true },
        level: { id: true, naziv: true, xpMin: true, xpMax: true }
      }
    });
  }

async getLeaderboard() {
  return await this.korisnikRepository.find({
    relations: ['level'],
    select: {
      id: true,
      ime: true,
      prezime: true,
      korisnickoIme: true,
      ukupniXp: true,
      level: {
        id: true,
        naziv: true,
      }
    },
    order: {
      ukupniXp: 'DESC',
    }
  });
}
}