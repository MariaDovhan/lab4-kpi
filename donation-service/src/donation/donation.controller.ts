import { Controller, Post, Body } from '@nestjs/common';
import { DonationService } from './donation.service';
import { DonationType } from '../shared/events/donation.events';

@Controller('donations')
export class DonationController {
  constructor(private readonly donationService: DonationService) {}

  @Post()
  create(@Body() body: { donorId: number; donationType: DonationType }) {
    return this.donationService.recordDonation(body.donorId, body.donationType);
  }
}