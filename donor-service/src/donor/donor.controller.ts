import { Controller, Post, Get, Body } from '@nestjs/common';
import { DonorService } from './donor.service';

@Controller('donors')
export class DonorController {
  constructor(private readonly donorService: DonorService) {}

  @Post()
  create(@Body() body: { name: string }) {
    return this.donorService.create(body.name);
  }

  @Get()
  findAll() {
    return this.donorService.findAll();
  }
}