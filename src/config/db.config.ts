import { SequelizeModuleOptions } from '@nestjs/sequelize';
require('dotenv').config();

const { DB_HOST, DB_PORT, DB_NAME, DB_USERNAME, DB_PASSWORD } = process.env;
export const config: SequelizeModuleOptions = {
  dialect: 'postgres',
  username: DB_USERNAME,
  password: DB_PASSWORD,
  port: Number(DB_PORT) || 5432,
  host: DB_HOST,
  database: DB_NAME,
  synchronize: false,
  // alter: true,
  // models: ['dist/**/**.model{.ts,.js}'],
  autoLoadModels: true,
  logging: false,
};
