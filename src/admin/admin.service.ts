import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Admin } from '../entities/admin.entity';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(Admin)
    private adminRepo: Repository<Admin>,
  ) {}

  async login(
    email: string,
    password: string,
  ) {
    const admin =
      await this.adminRepo.findOne({
        where: { email },
      });

    if (
      !admin ||
      admin.password !== password
    ) {
      throw new UnauthorizedException(
        'Invalid credentials',
      );
    }

    return {
      message: 'Login successful',
      admin,
    };
  }
}