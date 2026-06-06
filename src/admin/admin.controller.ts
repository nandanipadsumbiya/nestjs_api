import {
  Controller,
  Post,
  Body,
} from '@nestjs/common';

import { AdminService } from './admin.service';
import { LoginDto } from './dto/login.dto';

@Controller('admin')
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
  ) {}

  @Post('login')
  async login(
    @Body() dto: LoginDto,
  ) {
    return this.adminService.login(
      dto.email,
      dto.password,
    );
  }
}