import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('donations')
export class Donation {
  @PrimaryGeneratedColumn('increment') id!: number;
  @Column() donorId!: string;
  @Column() type!: string;
  @CreateDateColumn() donatedAt!: Date;
}