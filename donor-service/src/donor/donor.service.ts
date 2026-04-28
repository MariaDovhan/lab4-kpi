import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Donor } from './donor.entity';
import {
  DonationCompletedEvent,
  MEDICAL_PAUSE_DAYS,
  DonationType,
} from '../shared/events/donation.events';

@Injectable()
export class DonorService {
  constructor(
    @InjectRepository(Donor)
    private readonly donorRepo: Repository<Donor>,
  ) {}

  async create(name: string): Promise<Donor> {
    return this.donorRepo.save({ name });
  }

  async findAll(): Promise<Donor[]> {
    return this.donorRepo.find();
  }

  async applyMedicalPause(event: DonationCompletedEvent): Promise<void> {
    const donor = await this.donorRepo.findOne({ where: { id: event.donorId } });
    if (!donor) throw new NotFoundException(`Donor ${event.donorId} not found`);

    const pauseDays = MEDICAL_PAUSE_DAYS[event.donationType as DonationType] ?? 60;
    const donatedAt = new Date(event.donatedAt);
    const statusEnd = new Date(donatedAt);
    statusEnd.setDate(statusEnd.getDate() + pauseDays);

    await this.donorRepo.update(event.donorId, {
      status: 'unavailable',
      statusEnd,
    });
  }
}