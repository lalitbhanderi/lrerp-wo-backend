import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { City } from 'src/models/city.model';
import { State } from 'src/models/state.model';
import { CityController } from './city.controller';
import { CityService } from './city.service';

@Module({
  imports: [SequelizeModule.forFeature([City, State])],
  controllers: [CityController],
  providers: [CityService],
  exports: [SequelizeModule, CityService],
})
export class CityModule {}
