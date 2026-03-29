const { API_BASE } = process.env;
require('dotenv').config();

import { AccountModule } from './modules/account/account.module';
import { AddressModule } from './modules/address/address.module';
import { AreaModule } from './modules/area/area.module';
import { AuthModule } from './modules/auth/auth.module';
import { CityModule } from './modules/city/city.module';
import { CompanyModule } from './modules/company/company.module';
import { ProductCategoryModule } from './modules/product-category/product-category.module';
import { ProductGroupModule } from './modules/product-group/product-group.module';
import { ProductSizeModule } from './modules/product-size/product-size.module';
import { ProductSubCategoryModule } from './modules/product-sub-category/product-sub-category.module';
import { ProductUnitOfMeasurementModule } from './modules/product-unit-of-measurement/product-unit-of-measurement.module';
import { ProductModule } from './modules/product/product.module';
import { SalesRegisterModule } from './modules/sales-register/sales-register.module';
import { SalesTransportModule } from './modules/sales-transport/sales-transport.module';
import { StateModule } from './modules/state/state.module';
import { UserModule } from './modules/user/user.module';

export const routes = [
  {
    path: `${API_BASE}/auth`,
    module: AuthModule,
  },
  {
    path: `${API_BASE}/user`,
    module: UserModule,
  },
  {
    path: `${API_BASE}/company`,
    module: CompanyModule,
  },
  {
    path: `${API_BASE}/account`,
    module: AccountModule,
  },
  {
    path: `${API_BASE}/product`,
    module: ProductModule,
  },
  {
    path: `${API_BASE}/product-group`,
    module: ProductGroupModule,
  },
  {
    path: `${API_BASE}/product-category`,
    module: ProductCategoryModule,
  },
  {
    path: `${API_BASE}/product-sub-category`,
    module: ProductSubCategoryModule,
  },
  {
    path: `${API_BASE}/product-unit-of-measurement`,
    module: ProductUnitOfMeasurementModule,
  },
  {
    path: `${API_BASE}/product-size`,
    module: ProductSizeModule,
  },
  {
    path: `${API_BASE}/sales-register`,
    module: SalesRegisterModule,
  },
  {
    path: `${API_BASE}/address`,
    module: AddressModule,
  },
  {
    path: `${API_BASE}/states`,
    module: StateModule,
  },
  {
    path: `${API_BASE}/cities`,
    module: CityModule
  },
  {
    path: `${API_BASE}/areas`,
    module: AreaModule
  },
  {
    path: `${API_BASE}/sales-transport`,
    module: SalesTransportModule
  },
];
