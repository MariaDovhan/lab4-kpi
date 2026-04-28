import { DataSource } from 'typeorm';
import { Donor } from '../donor/donor.entity';
import * as dotenv from 'dotenv';
dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5434/donor_db',
  entities: [Donor],
  migrations: ['migrations/*.ts'],
  synchronize: false,
});