import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn } from 'typeorm';
import { TipKorisnika } from '../tipkorisnika/tipKorisnika.entity';
import { Level } from '../level/level.entity';
import { Kod } from '../kod/kod.entity';

@Entity('korisnik')
export class Korisnik {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'tip_korisnika_id' })
  tipKorisnikaId!: number;

  @Column({ name: 'level_id' })
  levelId!: number;

  @Column({ length: 100 })
  ime!: string;

  @Column({ length: 100 })
  prezime!: string;

  @Column({ name: 'korisnicko_ime', length: 100, unique: true })
  korisnickoIme!: string;

  @Column({ length: 255, unique: true })
  email!: string;

  @Column({ name: 'lozinka_hash', length: 255 })
  lozinkaHash!: string;

  @Column({ name: 'ukupni_xp', default: 0 })
  ukupniXp!: number;

  @CreateDateColumn({ name: 'kreiran_at' })
  kreiranAt!: Date;

  @ManyToOne(() => TipKorisnika, (tip) => tip.korisnici)
  @JoinColumn({ name: 'tip_korisnika_id' })
  tipKorisnika!: TipKorisnika;

  @ManyToOne(() => Level, (level) => level.korisnici)
  @JoinColumn({ name: 'level_id' })
  level!: Level;

  @OneToMany(() => Kod, (kod) => kod.kreirao)
  kreiraniKodovi!: Kod[];

  @OneToMany(() => Kod, (kod) => kod.iskoristio)
iskoristeniKodovi!: Kod[];
}