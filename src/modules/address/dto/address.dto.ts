interface AreaDTO {
  id?: string;
  name?: string;
  pincode?: string;
}

interface CityDTO {
  id?: string;
  name?: string;
}

interface StateDTO {
  id?: string;
  name?: string;
  state_code?: string;
}

export class AddressDto {
  address_line_1?: string;
  address_line_2?: string;
  address_line_3?: string;
  area?: AreaDTO;
  city?: CityDTO;
  state?: StateDTO;
}

export interface FormattedAddressDto {
  line1: string;
  line2: string;
}
