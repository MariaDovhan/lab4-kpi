import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { Donation } from './donation.entity';
import { DonationService } from './donation.service';
import { DonationController } from './donation.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Donation]),
    ClientsModule.register([
      {
        name: 'DONATION_EVENTS',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL ?? 'amqp://guest:guest@localhost:5672'],
          queue: 'donor_service_queue',
          queueOptions: { durable: true },
        },
      },
    ]),
  ],
  providers: [DonationService],
  controllers: [DonationController],
})
export class DonationModule {}