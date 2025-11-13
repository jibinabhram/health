import { Controller, Post, Body, Get } from '@nestjs/common';
import { WifiService } from './wifi.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CalculatedData } from './entities/calculated-data.entity';

@Controller('data')
export class DataController {
  constructor(
    private wifiService: WifiService,
    @InjectRepository(CalculatedData)
    private calcRepo: Repository<CalculatedData>,
  ) {}

  @Post('upload')
  async uploadFromESP(@Body() body: any) {
    return this.wifiService.receiveDataFromESP32(body);
  }

  @Get('calculated')
  async getCalculatedData() {
    return this.calcRepo.find();
  }
}
