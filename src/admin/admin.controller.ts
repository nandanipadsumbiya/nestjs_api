import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
} from '@nestjs/common';

import {
  ApiBearerAuth,
} from '@nestjs/swagger';

import { LoginDto } from './dto/login.dto';

import { AdminService } from './admin.service';
import { AuthService } from '../auth/auth.service';

import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('admin')
export class AdminController {
  constructor(
    private readonly adminService: AdminService,
    private readonly authService: AuthService,
  ) {}

  @Post('login')
  async login(
    @Body() dto: LoginDto,
  ) {
    const admin =
      await this.adminService.validateAdmin(
        dto.email,
        dto.password,
      );

    return this.authService.generateToken(
      admin,
    );
  }

  @ApiBearerAuth('JWT-auth')
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile() {
    return {
      message:
        'JWT Authentication Working',
    };
  }
}