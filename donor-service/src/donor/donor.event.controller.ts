import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload, Ctx, RmqContext } from '@nestjs/microservices';
import { DonorService } from './donor.service';
import {
  DonationCompletedEvent,
  DONATION_COMPLETED_ROUTING_KEY,
} from '../shared/events/donation.events';

@Controller()
export class DonorEventController {
  private readonly logger = new Logger(DonorEventController.name);

  constructor(private readonly donorService: DonorService) {}

  @EventPattern(DONATION_COMPLETED_ROUTING_KEY)
  async handleDonationCompleted(
    @Payload() event: DonationCompletedEvent,
    @Ctx() context: RmqContext,
  ) {
    const channel = context.getChannelRef();
    const originalMsg = context.getMessage();
    try {
      this.logger.log(`Received donation.completed for donor ${event.donorId}`);
      await this.donorService.applyMedicalPause(event);
      channel.ack(originalMsg);
    } catch (err) {
      this.logger.error(`Failed to apply medical pause: ${(err as Error).message}`);
      channel.nack(originalMsg, false, false);
    }
  }
}