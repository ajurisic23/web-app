import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from 'auth/auth.module';
import { KorisnikModule } from 'korisnik/korisnik.module';
import { KodModule } from 'kod/kod.module';
@Module({
  imports: [
 TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: '',       
      database: 'xp_aplikacija',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    AuthModule,
    KorisnikModule,
    KodModule
  ],
  providers: [AppService]
})
export class AppModule {}