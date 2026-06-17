import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { Korisnik } from '../entiteti/korisnik/korisnik.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Korisnik]),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}