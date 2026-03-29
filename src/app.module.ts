import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { config } from './config/db.config';
// database
import { SequelizeModule } from '@nestjs/sequelize';

// routes
import { RouterModule } from '@nestjs/core';
import { routes } from './app.routes';

import { AccountModule } from './modules/account/account.module';
import { AuthModule } from './modules/auth/auth.module';
import { CompanyModule } from './modules/company/company.module';
import { ProductCategoryModule } from './modules/product-category/product-category.module';
import { ProductGroupModule } from './modules/product-group/product-group.module';
import { ProductSubCategoryModule } from './modules/product-sub-category/product-sub-category.module';
import { ProductModule } from './modules/product/product.module';
import { SalesRegisterModule } from './modules/sales-register/sales-register.module';
import { UserModule } from './modules/user/user.module';
import { ProductUnitOfMeasurementModule } from './modules/product-unit-of-measurement/product-unit-of-measurement.module';
import { ProductSizeModule } from './modules/product-size/product-size.module';
import { AddressModule } from './modules/address/address.module';
import { StateModule } from './modules/state/state.module';
import { CityModule } from './modules/city/city.module';
import { AreaModule } from './modules/area/area.module';
import { SalesTransportModule } from './modules/sales-transport/sales-transport.module';

@Module({
  imports: [
    SequelizeModule.forRoot(config),
    RouterModule.register(routes),
    UserModule,
    AuthModule,
    ProductModule,
    SalesRegisterModule,
    CompanyModule,
    AccountModule,
    ProductGroupModule,
    ProductCategoryModule,
    ProductSubCategoryModule,
    ProductUnitOfMeasurementModule,
    ProductSizeModule,
    AddressModule,
    StateModule,
    CityModule,
    AreaModule,
    SalesTransportModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
