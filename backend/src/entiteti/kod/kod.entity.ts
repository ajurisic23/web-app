import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn, CreateDateColumn } from 'typeorm';
import { Korisnik } from '../korisnik/korisnik.entity';

@Entity('kod')
export class Kod {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'kreirao_id' })
  kreiraoId!: number;

  @Column({ name: 'iskoristio_id', nullable: true })
  iskoristioId!: number | null;

  @Column({ length: 100, unique: true })
  naziv!: string;

  @Column({ name: 'vrijednost_xp' })
  vrijednostXp!: number;

  @Column({ default: false })
  iskoristen!: boolean;

  @CreateDateColumn({ name: 'kreiran_at' })
  kreiranAt!: Date;

  @Column({ name: 'iskoristen_at', nullable: true, type: 'datetime' })
  iskoristenAt!: Date | null;

  @ManyToOne(() => Korisnik, (korisnik) => korisnik.kreiraniKodovi)
  @JoinColumn({ name: 'kreirao_id' })
  kreirao!: Korisnik;

  @ManyToOne(() => Korisnik, (korisnik) => korisnik.iskoristeniKodovi)
  @JoinColumn({ name: 'iskoristio_id' })
  iskoristio!: Korisnik | null;
}