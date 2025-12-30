import { Injectable } from '@nestjs/common';
import { PowerService } from '../power/power.service';

@Injectable()
export class DiskService {
  constructor(private powerService: PowerService) {}

  getData() {
    console.log('20w power for getting data');
    this.powerService.supplyPower(20);
    return 'Reading data from disk';
  }
}
