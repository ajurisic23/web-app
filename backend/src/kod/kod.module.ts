import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KodController } from './kod.controller';
import { KodService } from './kod.service';
import { Korisnik } from '../entiteti/korisnik/korisnik.entity';
import { Kod } from 'entiteti/kod/kod.entity';
import { Level } from 'entiteti/level/level.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Korisnik, Kod, Level])],
  controllers: [KodController],
  providers: [KodService],
})
export class KodModule {}