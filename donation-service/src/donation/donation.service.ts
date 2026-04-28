import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Donation } from './donation.entity';
import {
  DonationCompletedEvent,
  DONATION_COMPLETED_ROUTING_KEY,
  DonationType,
} from '../shared/events/donation.events';

@Injectable()
export class DonationService {
  constructor(
    @InjectRepository(Donation)
    private readonly donationRepo: Repository<Donation>,
    @Inject('DONATION_EVENTS')
    private readonly client: ClientProxy,
  ) {}

  async recordDonation(donorId: number, donationType: DonationType): Promise<Donation> {
    const donation = await this.donationRepo.save({
      donorId: String(donorId),
      type: donationType,
    });

    const event: DonationCompletedEvent = {
      donationId: donation.id,
      donorId,
      donationType,
      donatedAt: donation.donatedAt.toISOString(),
    };

    this.client.emit(DONATION_COMPLETED_ROUTING_KEY, event);
    return donation;
  }
}