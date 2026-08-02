import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { CustomerRepository } from './customer.repository';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import {
  customerMessages,
} from './constants/customer.constant';

@Injectable()
export class CustomerService {
  constructor(
    private readonly customerRepository: CustomerRepository,
  ) {}

  async findAll() {
    const customers = await this.customerRepository.findAll();

    return {
      success: true,
      message: customerMessages.fetched,
      data: customers,
    };
  }

  async findById(id: number) {
    const customer = await this.customerRepository.findById(id);

    if (!customer) {
      throw new NotFoundException(
        customerMessages.notFound,
      );
    }

    return {
      success: true,
      message: customerMessages.fetchedById,
      data: customer,
    };
  }

  async create(createCustomerDto: CreateCustomerDto) {
    if (createCustomerDto.mobile) {
      const existingCustomer =
        await this.customerRepository.findByMobile(
          createCustomerDto.mobile,
        );

      if (existingCustomer) {
        throw new ConflictException(
          customerMessages.alreadyExists,
        );
      }
    }

    const customer =
      await this.customerRepository.create(
        createCustomerDto,
      );

    return {
      success: true,
      message: customerMessages.created,
      data: customer,
    };
  }

  async update(
    id: number,
    updateCustomerDto: UpdateCustomerDto,
  ) {
    const customer =
      await this.customerRepository.findById(id);

    if (!customer) {
      throw new NotFoundException(
        customerMessages.notFound,
      );
    }

    if (updateCustomerDto.mobile) {
      const existingCustomer =
        await this.customerRepository.findByMobile(
          updateCustomerDto.mobile,
        );

      if (
        existingCustomer &&
        existingCustomer.id !== id
      ) {
        throw new ConflictException(
          customerMessages.alreadyExists,
        );
      }
    }

    const updatedCustomer =
      await this.customerRepository.update(
        id,
        updateCustomerDto,
      );

    return {
      success: true,
      message: customerMessages.updated,
      data: updatedCustomer,
    };
  }

  async delete(id: number) {
    const customer =
      await this.customerRepository.findById(id);

    if (!customer) {
      throw new NotFoundException(
        customerMessages.notFound,
      );
    }

    await this.customerRepository.delete(id);

    return {
      success: true,
      message: customerMessages.deleted,
    };
  }
}