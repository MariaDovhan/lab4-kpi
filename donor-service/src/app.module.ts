import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { Donor } from './donor/donor.entity';
import { DonorModule } from './donor/donor.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5434/donor_db',
      entities: [Donor],
      synchronize: false,
    }),
    DonorModule,
  ],
})
export class AppModule {}