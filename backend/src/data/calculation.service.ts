import { Injectable } from '@nestjs/common';
import { RawData } from './entities/raw-data.entity';
import { CalculatedData } from './entities/calculated-data.entity';

@Injectable()
export class CalculationService {
  computeMetrics(rawData: RawData[]): CalculatedData {
    const totalDistance = rawData.reduce((sum, d) => sum + d.distance, 0);
    const topSpeed = Math.max(...rawData.map(d => d.speed));
    const sprintDistance = rawData.filter(d => d.speed > 7).reduce((sum, d) => sum + d.distance, 0);
    const hsrDistance = rawData.filter(d => d.speed > 5).reduce((sum, d) => sum + d.distance, 0);

    const hrMax = Math.max(...rawData.map(d => d.heartrate));

    const result = new CalculatedData();
    result.player_id = rawData[0].player_id;
    result.total_distance = totalDistance;
    result.top_speed = topSpeed;
    result.sprint_distance = sprintDistance;
    result.hsr_distance = hsrDistance;
    result.sprint_count = rawData.filter(d => d.speed > 7).length;
    result.accelerations = rawData.filter(d => d.x > 2).length;
    result.decelerations = rawData.filter(d => d.x < -2).length;
    result.max_acceleration = Math.max(...rawData.map(d => d.x));
    result.max_deceleration = Math.min(...rawData.map(d => d.x));
    result.player_load = totalDistance * 0.1;
    result.power_score = (topSpeed * hrMax) / 10;
    result.hr_max = hrMax;
    result.time_in_red_zone = rawData.filter(d => d.heartrate > 160).length;
    result.percent_in_red_zone = (result.time_in_red_zone / rawData.length) * 100;
    result.hr_recovery_time = hrMax / 10;
    return result;
  }
}
