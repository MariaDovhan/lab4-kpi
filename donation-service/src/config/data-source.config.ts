import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
      type: 'postgres',
      url: process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5433/donation_db',
      entities: ['dist/**/*.entity.js'],
      migrations: ['migrations/*.js'],
      synchronize: false,
});