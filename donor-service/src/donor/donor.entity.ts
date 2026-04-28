import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('donors')
export class Donor {
  @PrimaryGeneratedColumn('increment') id!: number;
  @Column() name!: string;
  @Column({ default: 'available' }) status!: string;
  @Column({
    type: 'timestamptz',
    default: () => "'9999-12-31 23:59:59+00'",
  })
  statusEnd!: Date;
}