import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
  ) {}

  generateToken(admin: any) {
    const payload = {
      id: admin.id,
      email: admin.email,
    };

    return {
      access_token:
        this.jwtService.sign(payload),
    };
  }
}