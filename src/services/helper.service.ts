import { Injectable } from '@nestjs/common';
import dayjs from 'dayjs';
import {
  AddressDto,
  FormattedAddressDto,
} from 'src/modules/address/dto/address.dto';

@Injectable()
export class HelperService {
  getFullAddress(address: AddressDto): FormattedAddressDto {
    if (!address) return { line1: '', line2: '' };

    const {
      address_line_1,
      address_line_2,
      address_line_3,
      area,
      city,
      state,
    } = address;

    // Combine all possible address parts safely
    const line1Parts = [
      address_line_1,
      address_line_2,
      address_line_3,
      area?.name,
      city?.name,
      area?.pincode,
    ].filter(Boolean); // remove undefined or empty strings

    const line2Parts = [
      city?.name,
      state?.name && state?.state_code
        ? `${state.name} (${state.state_code})`
        : state?.name,
    ].filter(Boolean);

    // Construct formatted values
    const line1 = line1Parts?.join(', ');
    const line2 = line2Parts?.join(', ');

    return { line1, line2 };
  }

  formatDate(
    date: Date | dayjs.Dayjs | string | undefined | null,
    dateFormat = 'DD-MM-YYYY',
  ): string {
    if (!date) return '';
    return dayjs(date).format(dateFormat);
  }

  /**
   * Convert numeric amount to words (supports decimals)
   * @param amount number|string
   * @returns string
   */
  numberToWords(amount: number | string): string {
    const ones = [
      '',
      'One',
      'Two',
      'Three',
      'Four',
      'Five',
      'Six',
      'Seven',
      'Eight',
      'Nine',
    ];
    const teens = [
      'Ten',
      'Eleven',
      'Twelve',
      'Thirteen',
      'Fourteen',
      'Fifteen',
      'Sixteen',
      'Seventeen',
      'Eighteen',
      'Nineteen',
    ];
    const tens = [
      '',
      '',
      'Twenty',
      'Thirty',
      'Forty',
      'Fifty',
      'Sixty',
      'Seventy',
      'Eighty',
      'Ninety',
    ];

    const convertLessThanThousand = (n: number): string => {
      if (n === 0) return '';
      let result = '';

      if (n >= 100) {
        result += ones[Math.floor(n / 100)] + ' Hundred';
        n %= 100;
        if (n > 0) result += ' ';
      }

      if (n >= 20) {
        result += tens[Math.floor(n / 10)];
        if (n % 10 > 0) result += ' ' + ones[n % 10];
      } else if (n >= 10) {
        result += teens[n - 10];
      } else if (n > 0) {
        result += ones[n];
      }

      return result;
    };

    try {
      let num: number =
        typeof amount === 'string'
          ? parseFloat(amount.replace(/,/g, ''))
          : Number(amount);

      if (isNaN(num)) return 'Invalid amount';
      if (num === 0) return 'Zero Only';

      const integerPart = Math.floor(num);
      const decimalPart = Math.round((num - integerPart) * 100);

      let result = '';
      if (integerPart === 0) {
        result = 'Zero';
      } else {
        const scales = ['', 'Thousand', 'Million', 'Billion'];
        let temp = integerPart;
        let scaleIndex = 0;
        const resultParts: string[] = [];

        while (temp > 0) {
          const chunk = temp % 1000;
          if (chunk > 0) {
            let chunkWords = convertLessThanThousand(chunk);
            if (scaleIndex > 0) chunkWords += ' ' + scales[scaleIndex];
            resultParts.unshift(chunkWords);
          }
          temp = Math.floor(temp / 1000);
          scaleIndex++;
        }

        result = resultParts.join(' ');
      }

      if (decimalPart === 0) {
        return result + ' Only';
      } else {
        const decimalWords = convertLessThanThousand(decimalPart);
        return result + ' and ' + decimalWords + ' Paisa Only';
      }
    } catch (error) {
      return 'Invalid amount';
    }
  }
}
