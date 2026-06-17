import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KorisnikController } from './korisnik.controller';
import { KorisnikService } from './korisnik.service';
import { Korisnik } from '../entiteti/korisnik/korisnik.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Korisnik])],
  controllers: [KorisnikController],
  providers: [KorisnikService],
})
export class KorisnikModule {}