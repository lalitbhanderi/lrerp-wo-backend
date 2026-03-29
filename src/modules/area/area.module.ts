import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Area } from 'src/models/area.model';
import { AreaController } from './area.controller';
import { AreaService } from './area.service';

@Module({
  imports: [SequelizeModule.forFeature([Area])],
  controllers: [AreaController],
  providers: [AreaService],
  exports: [SequelizeModule, AreaService],
})
export class AreaModule {}
