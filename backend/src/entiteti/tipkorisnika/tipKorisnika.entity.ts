import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";
import {Korisnik} from "../korisnik/korisnik.entity"

@Entity('tip_korisnika')
export class TipKorisnika{

  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 50 })
  naziv!: string;

  @OneToMany(() => Korisnik, (korisnik) => korisnik.tipKorisnika)
  korisnici!: Korisnik[];

}