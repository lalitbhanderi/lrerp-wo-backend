import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { ProductVariantSize } from 'src/models/product-variant-size.model';
import { Product } from 'src/models/product.model';
import { JwtUserDTO } from '../auth/dto/JwtUser.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductGSTDto } from './dto/product-gst.dto';
import { ProductSizeDto } from './dto/product-sizes.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductGST } from 'src/models/product-gst.model';
import { ProductCategories } from 'src/models/product-category.model';
import { ProductSize } from 'src/models/product-size.model';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product)
    private productModel: typeof Product,
    @InjectModel(ProductGST)
    private productGSTModel: typeof ProductGST,
    @InjectModel(ProductVariantSize)
    private productVariantSizeModel: typeof ProductVariantSize,
  ) {}

  async create(createProductDto: CreateProductDto, jwtUserDTO: JwtUserDTO) {
    const { product_name, ...rest } = createProductDto;
    let slug = product_name
      .toLowerCase()
      .replace(/ /g, '-')
      .replace(/[^\w-]+/g, '');
    const existProductWithSlug = await this.productModel.findAndCountAll({
      where: {
        slug: {
          [Op.like]: `%${slug}%`,
        },
      },
    });
    if (existProductWithSlug.count) {
      slug = slug + '-' + existProductWithSlug.count;
    }

    const product = await this.productModel.create({
      user_id: jwtUserDTO.id,
      product_name,
      slug,
      ...rest,
    });

    if (createProductDto.product_gst?.length) {
      await this.createProductGST(product.id, createProductDto.product_gst);
    }

    if (createProductDto.product_sizes?.length) {
      await this.createProductSizes(product.id, createProductDto.product_sizes);
    }

    return product;
  }

  async createProductGST(product_id: string, productGST: ProductGSTDto[]) {
    return Promise.all(
      productGST.map((gst) =>
        this.productGSTModel.create({
          ...gst,
          product_id,
        }),
      ),
    );
  }

  async createProductSizes(product_id: string, productSizes: ProductSizeDto[]) {
    return Promise.all(
      productSizes.map((size) =>
        this.productVariantSizeModel.create({
          ...size,
          product_id,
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
    const { count, rows: product } = await this.productModel.findAndCountAll({
      attributes: ['id', 'product_name', 'slug', 'createdAt'],
      include: [
        { model: ProductCategories, attributes: ['description'] },
        {
          model: ProductGST,
          attributes: [
            'transaction_type',
            'gst_percent',
            'cgst_percent',
            'sgst_percent',
            'igst_percent',
            'hsn_sac',
            'cess_percent',
            'gst_inclusive',
            'sale_value',
            'createdAt',
          ],
          order: [['createdAt', 'asc']],
        },
        {
          model: ProductVariantSize,
          attributes: ['id', 'mrp', 'retail_price', 'opening_stock_qty'],
          include: [{ model: ProductSize, attributes: ['description'] }],
        },
      ],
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

  async findOne(jwtUserDTO: JwtUserDTO, slug: string) {
    const data = await this.productModel.findOne({
      attributes: ['id', 'product_name', 'slug', 'register_type', 'product_type', 'nature', 'group_id', 'category_id', 'sub_category_id', 'bill_name', 'unicode_name', 'product_unit_id', 'rate_per_qty', 'content_unit_id', 'content_unit_qty', 'purchase', 'sale', 'rate', 'currency', 'commission_on', 'general_remark', 'split_product_by_sizewise', 'favorite', 'createdAt'],
      include: [
        { model: ProductCategories, attributes: ['description'] },
        {
          model: ProductGST,
          attributes: [
            'id',
            'transaction_type',
            'gst_percent',
            'cgst_percent',
            'sgst_percent',
            'igst_percent',
            'hsn_sac',
            'cess_percent',
            'gst_inclusive',
            'sale_value',
            'createdAt',
          ],
          order: [['createdAt', 'asc']],
        },
        {
          model: ProductVariantSize,
          attributes: ['id', 'content_qty', 'barcode', 'opening_stock_qty', 'opening_stock_rate', 'mrp', 'retail_price', 'wholesale_price', 'labor_rate', 'cost_price', 'purchase_rate', 'master_pkg_carton', 'master_pkg_qty', 'master_pkg_mrp', 'master_pkg_weight', 'master_inr_carton', 'master_inr_qty', 'master_inr_mrp', 'master_inr_weight', 'scheme', 'scheme_as_amount', 'discount_one_percent', 'discount_one_as_amount', 'discount_two_percent', 'discount_two_as_amount', 'scheme_qty', 'scheme_free_qty', 'scheme_free_percent', 'retail_pkg_qty', 'retail_pkg_weight', 'rol', 'minimum_qty', 'note_one', 'note_second', 'remark'],
          include: [{ model: ProductSize, attributes: ['id', 'description'] }],
        },
      ],
      where: { slug, user_id: jwtUserDTO.id, is_active: true },
    });
    if (!data) throw new NotFoundException('The product has been deactivated');
    return data;
  }

  async update(
    jwtUserDTO: JwtUserDTO,
    slug: string,
    updateProductDto: UpdateProductDto,
  ) {
    const { product_gst, product_sizes, ...rest } = updateProductDto;
    const product = await this.checkExist(slug);

    // Update main product
    await product.update({
      user_id: jwtUserDTO.id,
      ...rest,
    });

    // Update or insert GST
    if (product_gst && product_gst.length) {
      await Promise.all(
        product_gst.map(async (gst) => {
          if (gst?.id) {
            // update existing gst
            await this.productGSTModel.update(gst, {
              where: { id: gst.id, product_id: product.id },
            });
          } else {
            // insert new size
            await this.productGSTModel.create({
              ...gst,
              product_id: product.id,
            });
          }
        }),
      );
    }

    // Update or insert sizes
    if (product_sizes && product_sizes.length) {
      await Promise.all(
        product_sizes.map(async (size) => {
          if (size?.id) {
            // update existing size
            await this.productVariantSizeModel.update(size, {
              where: { id: size.id, product_id: product.id },
            });
          } else {
            // insert new size
            await this.productVariantSizeModel.create({
              ...size,
              product_id: product.id,
            });
          }
        }),
      );
    }

    return product;
  }

  async remove(jwtUserDTO: JwtUserDTO, slug: string) {
    const existProduct = await this.checkExist(slug);
    const product = await this.productModel.destroy({
      where: { id: existProduct?.id, user_id: jwtUserDTO.id },
      cascade: true,
    });

    return product;
  }

  async checkExist(slug: string) {
    const product = await this.productModel.findOne({
      where: { slug: slug },
    });
    if (!product) throw new NotFoundException('Product Not Found');
    return product;
  }
}
