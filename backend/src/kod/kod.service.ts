import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Kod } from '../entiteti/kod/kod.entity';
import { Korisnik } from '../entiteti/korisnik/korisnik.entity';
import { Level } from '../entiteti/level/level.entity';

@Injectable()
export class KodService {

  constructor(
    @InjectRepository(Kod)
    private kodRepository: Repository<Kod>,
    @InjectRepository(Korisnik)
    private korisnikRepository: Repository<Korisnik>,
    @InjectRepository(Level)
    private levelRepository: Repository<Level>,
  ) {}


  
  async kreirajKod(profesorId: number, naziv: string, vrijednostXp: number) {
    const postojeci = await this.kodRepository.findOne({ where: { naziv } });
    if (postojeci) {
      throw new BadRequestException('Kod s tim nazivom već postoji');
    }
    const noviKod = this.kodRepository.create({
      kreiraoId: profesorId,
      naziv,
      vrijednostXp,
      iskoristen: false,
    });

    await this.kodRepository.save(noviKod);
    return { poruka: 'Kod uspješno kreiran'};
  }


  async iskoristiKod(studentId: number, naziv: string) {
    const kod = await this.kodRepository.findOne({ where: { naziv } });
    if (!kod) {
      throw new NotFoundException('Takav kod ne postoji, pokušajte ponovo.');
    }
    if (kod.iskoristen) {
      throw new BadRequestException('Već si dobio XP!');
    }
    kod.iskoristen = true;
    kod.iskoristenAt = new Date();
    kod.iskoristioId = studentId;
    await this.kodRepository.save(kod);
    const student = await this.korisnikRepository.findOne({ where: { id: studentId } });
    student!.ukupniXp += kod.vrijednostXp;
    const noviLevel = await this.levelRepository
      .createQueryBuilder('level')
      .where(':xp BETWEEN level.xpMin AND level.xpMax', { xp: student!.ukupniXp })
      .getOne();
    if (noviLevel) {
      student!.levelId = noviLevel.id;
    }
    await this.korisnikRepository.save(student!);
    return {
      poruka: 'Kod iskorišten',
      dobijenXp: kod.vrijednostXp,
      ukupniXp: student!.ukupniXp,
      level: noviLevel?.naziv,
    };
  }
}