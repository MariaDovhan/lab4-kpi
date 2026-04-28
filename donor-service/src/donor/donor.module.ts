import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Donor } from './donor.entity';
import { DonorService } from './donor.service';
import { DonorController } from './donor.controller';
import { DonorEventController } from './donor.event.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Donor])],
  providers: [DonorService],
  controllers: [DonorController, DonorEventController],
})
export class DonorModule {}