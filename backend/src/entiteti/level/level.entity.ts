import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Korisnik } from '../korisnik/korisnik.entity';

@Entity('level')

export class Level {
  @PrimaryGeneratedColumn()
  id!: number;
  @Column({ unique: true })
  brojLevela!: number;
  @Column({ length: 100 })
  naziv!: string;
  @Column()
  xpMin!: number;
  @Column()
  xpMax!: number;
  @OneToMany(() => Korisnik, (korisnik) => korisnik.level)
  korisnici!: Korisnik[];
}