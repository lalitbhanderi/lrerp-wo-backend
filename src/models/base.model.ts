import { Column, Model } from 'sequelize-typescript';

export class BaseModel extends Model {
  @Column({ defaultValue: true })
  is_active: boolean;
}
