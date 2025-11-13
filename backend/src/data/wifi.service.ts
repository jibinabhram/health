import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RawData } from './entities/raw-data.entity';
import { CalculationService } from './calculation.service';
import { CalculatedData } from './entities/calculated-data.entity';

@Injectable()
export class WifiService {
  constructor(
    @InjectRepository(RawData)
    private rawRepo: Repository<RawData>,
    @InjectRepository(CalculatedData)
    private calcRepo: Repository<CalculatedData>,
    private calcService: CalculationService,
  ) {}

  async receiveDataFromESP32(data: any[]): Promise<string> {
    const savedRaw = await this.rawRepo.save(data);
    const playerGroups = this.groupByPlayer(savedRaw);
    for (const id in playerGroups) {
      const result = this.calcService.computeMetrics(playerGroups[id]);
      await this.calcRepo.save(result);
    }
    return 'Data processed successfully';
  }

  private groupByPlayer(data: RawData[]) {
    return data.reduce((acc, curr) => {
      (acc[curr.player_id] = acc[curr.player_id] || []).push(curr);
      return acc;
    }, {});
  }
}
