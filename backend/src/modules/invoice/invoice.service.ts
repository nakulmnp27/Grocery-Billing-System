import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InvoiceRepository } from './invoice.repository';
import { InvoiceCalculationService } from './invoice-calculation.service';

import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { GetInvoicesDto } from './dto/get-invoices.dto';
import { invoiceMessages } from './constants/invoice.constant';
import {
  invoiceStatus,
} from './constants/invoice.constant';

interface CalculationItem {
  productId: number;

  productName: string;

  hsnCode: string;

  purchaseRate: number;

  profitPerUnit: number;

  unitId: number;

  unitName: string;

  quantity: number;

  gstPercentage: number;
}

@Injectable()
export class InvoiceService {
  constructor(
    private readonly invoiceRepository: InvoiceRepository,
    private readonly invoiceCalculationService: InvoiceCalculationService,
  ) {}

  async findAll(query: GetInvoicesDto) {
    const invoices =
      await this.invoiceRepository.findAll(query);

    return {
      success: true,
      message: invoiceMessages.fetched,
      data: invoices,
    };
  }

  async findById(id: number) {
    const invoice =
      await this.invoiceRepository.findById(id);

    if (!invoice) {
      throw new NotFoundException(
        invoiceMessages.notFound,
      );
    }

    return {
      success: true,
      message: invoiceMessages.fetchedById,
      data: invoice,
    };
  }

  async create(createInvoiceDto: CreateInvoiceDto) {
    let customerName = 'Walk-in Customer';
    let customerMobile: string | null = null;
    let customerAddress: string | null = null;

    if (createInvoiceDto.customerId) {
      const customer =
        await this.invoiceRepository.findCustomerById(
          createInvoiceDto.customerId,
        );

      if (!customer) {
        throw new NotFoundException(
          invoiceMessages.customerNotFound,
        );
      }

      customerName = customer.name;
      customerMobile = customer.mobile;
      customerAddress =
        customer.address;
    }

    // const productIds = createInvoiceDto.items.map(
    //   (item) => item.productId,
    // );

    // const unitIds = createInvoiceDto.items.map(
    //   (item) => item.unitId,
    // );

    // const products =
    //   await this.invoiceRepository.findProductsByIds(
    //     productIds,
    //   );

    // if (products.length !== productIds.length) {
    //   throw new NotFoundException(
    //     invoiceMessages.productNotFound,
    //   );
    // }

    // const units =
    //   await this.invoiceRepository.findUnitsByIds(
    //     unitIds,
    //   );

    // if (units.length !== unitIds.length) {
    //   throw new NotFoundException(
    //     invoiceMessages.unitNotFound,
    //   );
    // }
    const productIds = createInvoiceDto.items.map(
  (item) => item.productId,
);

const unitIds = [
  ...new Set(
    createInvoiceDto.items.map(
      (item) => item.unitId,
    ),
  ),
];

const products =
  await this.invoiceRepository.findProductsByIds(
    productIds,
  );

if (products.length !== productIds.length) {
  throw new NotFoundException(
    invoiceMessages.productNotFound,
  );
}

const units =
  await this.invoiceRepository.findUnitsByIds(
    unitIds,
  );

if (units.length !== unitIds.length) {
  throw new NotFoundException(
    invoiceMessages.unitNotFound,
  );
}

    const productUnitMappings =
      await this.invoiceRepository.findProductUnits(
        productIds,
      );

    const productMap = new Map(
      products.map((product) => [
        product.id,
        product,
      ]),
    );

    const unitMap = new Map(
      units.map((unit) => [
        unit.id,
        unit,
      ]),
    );

    const productUnitSet = new Set(
      productUnitMappings.map(
        (mapping) =>
          `${mapping.productId}-${mapping.unitId}`,
      ),
    );

    const calculationItems: CalculationItem[] = [];

    for (const item of createInvoiceDto.items) {
      const mappingKey =
        `${item.productId}-${item.unitId}`;

      if (!productUnitSet.has(mappingKey)) {
        throw new NotFoundException(
          invoiceMessages.invalidProductUnit,
        );
      }

      const product =
        productMap.get(item.productId)!;

      const unit =
        unitMap.get(item.unitId)!;

      calculationItems.push({
        productId: product.id,

        productName: product.name,

        hsnCode:
          product.hsnCode ?? '',

        purchaseRate: item.purchaseRate,

        profitPerUnit: item.profitPerUnit,

        unitId: unit.id,

        unitName: unit.name,

        quantity: item.quantity,

        gstPercentage:
          Number(product.gstPercentage),
      });
    }

    const {
      invoiceItems,
      subTotal,
      totalGst,
      totalProfit,
      grandTotal,
    } =
      this.invoiceCalculationService.calculate(
        calculationItems,
      );

      if (
  createInvoiceDto.status ===
  invoiceStatus.draft &&
  createInvoiceDto.customerId
) {
  const existingDraft =
    await this.invoiceRepository.findDraftByCustomerId(
      createInvoiceDto.customerId,
    );

  if (existingDraft) {
    const invoice =
      await this.invoiceRepository.updateDraft(
        existingDraft.id,

        customerName,

        customerMobile,

        customerAddress,

        subTotal,

        totalGst,

        totalProfit,

        grandTotal,

        invoiceItems,
      );

    return {
      success: true,
      message:
        invoiceMessages.updated,
      data: invoice,
    };
  }
}

    const invoice =
      await this.invoiceRepository.create(
        createInvoiceDto,
        customerName,
        customerMobile,
        customerAddress,
        subTotal,
        totalGst,
        totalProfit,
        grandTotal,
        invoiceItems,
      );

    return {
      success: true,
      message: invoiceMessages.created,
      data: invoice,
    };
  }
  
async findDraftByCustomerId(
  customerId: number,
) {
  const draft =
    await this.invoiceRepository.findDraftByCustomerId(
      customerId,
    );

  return {
    success: true,
    data: draft,
  };
}
}
