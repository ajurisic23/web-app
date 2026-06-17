import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Korisnik } from '../entiteti/korisnik/korisnik.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Korisnik)
    private korisnikRepository: Repository<Korisnik>,
  ) {}

  async registracija(ime: string, prezime: string, korisnickoIme: string, email: string, lozinka: string) {
    const postojecimail = await this.korisnikRepository.findOne({ where: { email } });
    const postojeciusername = await this.korisnikRepository.findOne({ where: { korisnickoIme } });
    if (postojecimail) {
      throw new BadRequestException('Korisnik s tim emailom već postoji');
    }
    else if(postojeciusername){
    throw new BadRequestException('Korisnik s tim korisnickim imenom već postoji');
    }
    const hash = await bcrypt.hash(lozinka, 10);
    const noviKorisnik = this.korisnikRepository.create({
      ime,
      prezime,
      korisnickoIme,
      email,
      lozinkaHash: hash,
      tipKorisnikaId: 2,  
      levelId: 1,   
      ukupniXp: 0,
    });
    await this.korisnikRepository.save(noviKorisnik);
    return { poruka: 'Registracija uspješna' };
  }


  async prijava(email: string, lozinka: string) {
    const korisnik = await this.korisnikRepository.findOne({ where: { email }, relations: ['tipKorisnika', 'level'] });
    if (!korisnik) {
      throw new UnauthorizedException('Pogrešan email ili lozinka');
    }
    const lozinkaIspravna = await bcrypt.compare(lozinka, korisnik.lozinkaHash);
    if (!lozinkaIspravna) {
      throw new UnauthorizedException('Pogrešan email ili lozinka');
    }
    return {
      id: korisnik.id,
      ime: korisnik.ime,
      prezime: korisnik.prezime,
      korisnickoIme: korisnik.korisnickoIme,
      email: korisnik.email,
      uloga: korisnik.tipKorisnika.naziv,
      level: korisnik.level.naziv,
      ukupniXp: korisnik.ukupniXp,
    };
  }
}