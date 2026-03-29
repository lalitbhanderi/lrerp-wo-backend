import { Injectable } from '@nestjs/common';
import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { CompanyService } from '../../modules/company/company.service';

@ValidatorConstraint({ async: true })
@Injectable()
export class IsCompanyIdValidConstraint
  implements ValidatorConstraintInterface
{
  constructor(private readonly companyService: CompanyService) {}

  async validate(
    company_id: string,
  ): Promise<boolean> {
    
    try {
      const company = await this.companyService.checkExist(company_id);
      return !!company;
    } catch (e) {
      return false;
    }
  }

  defaultMessage(): string {
    return 'company_id is invalid or does not exist';
  }
}

export function IsCompanyIdValid(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsCompanyIdValidConstraint,
    });
  };
}
