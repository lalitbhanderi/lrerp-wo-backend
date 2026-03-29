import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { State } from 'src/models/state.model';
import { StateController } from './state.controller';
import { StateService } from './state.service';

@Module({
  imports: [SequelizeModule.forFeature([State])],
  controllers: [StateController],
  providers: [StateService],
  exports: [SequelizeModule, StateService],
})
export class StateModule {}
