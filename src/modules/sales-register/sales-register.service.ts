import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Company } from 'src/models/company.model';
import { SalesAddLess } from 'src/models/sales-add-less-details.model';
import { SalesItems } from 'src/models/sales-items.model';
import { SalesMultiJournalPosting } from 'src/models/sales-multi-journal-posting.model';
import { SalesRegister } from 'src/models/sales-register.model';
import { SalesTransportDetails } from 'src/models/sales-transport-details.model';
import { User } from 'src/models/user.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateSalesRegisterDto } from './dto/create-sales-register.dto';
import { SalesAddLessDto } from './dto/sales-add-less.dto';
import { SalesItemsDto } from './dto/sales-items.dto';
import { SalesMultiJournalPostingDto } from './dto/sales-multi-journal-posting.dto';
import { UpdateSalesRegisterDto } from './dto/update-sales-register.dto';
import { taxInvoiceTemplate } from './templates/tax-invoice';
import { Account } from 'src/models/account.model';
import { SalesTransport } from 'src/models/sales-transport.model';
import { Product } from 'src/models/product.model';
import { ProductGST } from 'src/models/product-gst.model';
import { State } from 'src/models/state.model';
import { Area } from 'src/models/area.model';
import { City } from 'src/models/city.model';
import { HelperService } from 'src/services/helper.service';
const pdf = require('pdf-creator-node');

@Injectable()
export class SalesRegisterService {
  constructor(
    @InjectModel(SalesRegister)
    private SalesRegisterModel: typeof SalesRegister,
    @InjectModel(SalesAddLess)
    private salesAddLessModel: typeof SalesAddLess,
    @InjectModel(SalesItems)
    private salesItemsModel: typeof SalesItems,
    @InjectModel(SalesMultiJournalPosting)
    private salesMultiJournalPostingModel: typeof SalesMultiJournalPosting,
    @InjectModel(SalesTransportDetails)
    private salesTransportDetailsModel: typeof SalesTransportDetails,
    @InjectModel(User)
    private userModel: typeof User,
    @InjectModel(Company)
    private companyModel: typeof Company,
    @InjectModel(Account)
    private accountModel: typeof Account,
    @InjectModel(SalesTransport)
    private salesTransportModel: typeof SalesTransport,
    @InjectModel(Product)
    private productModel: typeof Product,
    @InjectModel(ProductGST)
    private productGSTModel: typeof ProductGST,
  ) {}

  async create(
    createSalesRegisterDto: CreateSalesRegisterDto,
    jwtUserDTO: JwtUserDTO,
  ) {
    const { ...rest } = createSalesRegisterDto;

    const salesRegister = await this.SalesRegisterModel.create({
      user_id: jwtUserDTO.id,
      ...rest,
    });

    if (createSalesRegisterDto.sales_items?.length) {
      await this.createSalesItems(
        jwtUserDTO.id,
        salesRegister.id,
        createSalesRegisterDto.sales_items,
      );
    }

    if (createSalesRegisterDto.add_less_details?.length) {
      await this.createSalesAddLess(
        salesRegister.id,
        createSalesRegisterDto.add_less_details,
      );
    }

    if (createSalesRegisterDto.multi_journal_posting?.length) {
      await this.createSalesMultiJournalPosting(
        salesRegister.id,
        createSalesRegisterDto.multi_journal_posting,
      );
    }

    if (createSalesRegisterDto.transport_details) {
      await this.salesTransportDetailsModel.create({
        ...createSalesRegisterDto.transport_details,
        sale_id: salesRegister.id,
      });
    }

    return salesRegister;
  }

  async createSalesAddLess(sale_id: string, salesAddLess: SalesAddLessDto[]) {
    return Promise.all(
      salesAddLess.map((items) =>
        this.salesAddLessModel.create({
          ...items,
          sale_id,
        }),
      ),
    );
  }

  async createSalesItems(
    user_id: string,
    sale_id: string,
    salesItems: SalesItemsDto[],
  ) {
    return Promise.all(
      salesItems.map((items) =>
        this.salesItemsModel.create({
          ...items,
          user_id,
          sale_id,
        }),
      ),
    );
  }

  async createSalesMultiJournalPosting(
    sale_id: string,
    salesMultiJournalPosting: SalesMultiJournalPostingDto[],
  ) {
    return Promise.all(
      salesMultiJournalPosting.map((items) =>
        this.salesMultiJournalPostingModel.create({
          ...items,
          sale_id,
        }),
      ),
    );
  }

  async findAll(
    jwtUserDTO: JwtUserDTO,
    keyword: string,
    offset: number = 0,
    limit: number = 10,
  ) {
    let optionalFilter = {};
    if (keyword) {
      optionalFilter = {
        ...optionalFilter,
        product_name: { [Op.like]: `%${keyword}%` },
      };
    }
    const { count, rows: product } =
      await this.SalesRegisterModel.findAndCountAll({
        where: {
          [Op.and]: [{ user_id: jwtUserDTO.id }],
          ...optionalFilter,
        },
        order: [['createdAt', 'desc']],
        offset: offset ? offset * limit : 0,
        limit: limit,
      });
    return {
      count: count,
      current_page: offset ? +offset : 0,
      total_pages: Math.ceil(count / limit),
      products: product,
    };
  }

  async findOne(jwtUserDTO: JwtUserDTO, id: string) {
    try {
      const data = await this.SalesRegisterModel.findOne({
        where: { id, user_id: jwtUserDTO.id },
        include: [
          { model: this.userModel },
          { model: this.companyModel },
          { model: this.accountModel },
          { model: this.salesTransportDetailsModel },
        ],
      });
      if (!data) throw new NotFoundException();
      return data;
    } catch (e) {
      return null;
    }
  }

  async generateInvoice(jwtUserDTO: JwtUserDTO, id: string) {
    // try {
    const data = await this.SalesRegisterModel.findOne({
      attributes: [
        'id',
        'bill_no',
        'bill_date',
        'challan_no',
        'nature',
        'order_ref_no',
        'terms_date',
        'terms',
        'sub_total_qty',
        'sub_total_amount',
        'discount_amount',
        'taxable_amount',
        'cgst_amount',
        'sgst_amount',
        'igst_amount',
        'round_off',
        'net_amount',
      ],
      include: [
        {
          model: Company,
          attributes: [
            'id',
            'name',
            'address_line_1',
            'address_line_2',
            'address_line_3',
            'mobile',
            'email',
            'gstin_no',
            'gst_date',
            'pan',
            'cin_no',
          ],
          include: [
            { model: Area, attributes: ['name', 'pincode'] },
            { model: City, attributes: ['name'] },
            { model: State, attributes: ['name', 'state_code'] },
          ],
        },
        {
          model: Account,
          attributes: [
            'id',
            'name',
            'address_line_1',
            'address_line_2',
            'address_line_3',
            'mobile',
            'email',
            'gstin_1',
            'valid_from_1',
            'pan',
            'cin_no',
          ],
          include: [
            { model: Area, attributes: ['name', 'pincode'] },
            { model: City, attributes: ['name'] },
            { model: State, attributes: ['name', 'state_code'] },
          ],
        },
        {
          model: SalesTransportDetails,
          include: [
            {
              model: SalesTransport,
              attributes: ['name'],
            },
          ],
        },
        {
          model: SalesItems,
          attributes: [
            'description',
            'size',
            'box',
            'pcs',
            'qty',
            'uom',
            'gross_rate',
            'basic_rate',
            'disc1_percent',
            'disc2_percent',
            'cgst_percent',
            'amount',
          ],
          include: [
            {
              model: Product,
              attributes: ['product_name'],
              include: [
                {
                  model: ProductGST,
                },
              ],
            },
          ],
        },
        // { model: User },
      ],
      where: { id, user_id: jwtUserDTO.id },
      raw: true,
      nest: true,
    });
    // console.log('data', data);
    // console.log('tax_type', data?.tax_type);

    if (!data) throw new NotFoundException();
    // return data;
    const helperService = await new HelperService();
    const companyAddress = helperService.getFullAddress(data?.company ?? {});
    const buyerAddress = helperService.getFullAddress(data?.buyer ?? {});
    const salesItems = Array.isArray(data?.sales_items)
      ? data?.sales_items?.map((item, index) => ({
          sr: index + 1,
          ...item,
        }))
      : [];
    const filename = 'invoice_' + Math.random() + '.pdf';
    const document = {
      html: taxInvoiceTemplate,
      data: {
        ...data,
        salesItems,
        companyAddress: companyAddress?.line1,
        companyState: companyAddress?.line2,
        company_gst_date: helperService.formatDate(data?.company?.gst_date),
        bill_date: helperService.formatDate(data?.bill_date),
        terms_date: helperService.formatDate(data?.terms_date),
        buyerAddress: buyerAddress?.line1,
        buyerState: buyerAddress?.line2,
        net_amount_in_words: helperService.numberToWords(data?.net_amount),
        year: new Date().getFullYear(),
      },
      path: '../assets/invoice/' + filename,
    };
    await pdf
      .create(document)
      .then((res) => {
        console.log('res', res);
      })
      .catch((error) => {
        console.log('error', error);
      });
    // const filepath = 'uploads/invoice/' + filename;
    return '/invoice/' + filename;
    // } catch (e) {
    //   return null;
    // }
  }

  async update(
    jwtUserDTO: JwtUserDTO,
    slug: string,
    updateSalesRegisterDto: UpdateSalesRegisterDto,
  ) {
    const { ...rest } = updateSalesRegisterDto;
    const product = await this.checkExist(slug);

    // Update main product
    await product.update({
      user_id: jwtUserDTO.id,
      ...rest,
    });

    // // Update or insert sizes
    // if (product_sizes && product_sizes.length) {
    //   await Promise.all(
    //     product_sizes.map(async (size) => {
    //       if (size.id) {
    //         // update existing size
    //         await this.ProductSizeModel.update(size, {
    //           where: { id: size.id, product_id: product.id },
    //         });
    //       } else {
    //         // insert new size
    //         await this.ProductSizeModel.create({
    //           ...size,
    //           product_id: product.id,
    //         });
    //       }
    //     }),
    //   );
    // }

    return product;
  }

  async remove(jwtUserDTO: JwtUserDTO, slug: string) {
    const existProduct = await this.checkExist(slug);
    const product = await this.SalesRegisterModel.destroy({
      where: { id: existProduct?.id, user_id: jwtUserDTO.id },
      cascade: true,
    });

    return product;
  }

  async checkExist(slug: string) {
    const product = await this.SalesRegisterModel.findOne({
      where: { slug: slug },
    });
    if (!product) throw new NotFoundException('Product Not Found');
    return product;
  }
}
