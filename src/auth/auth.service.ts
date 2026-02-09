import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService, private readonly jwtService: JwtService) {}

  async login(account: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { account}})
    if (!user || !user.isActive) {
      throw new UnauthorizedException('Cuenta no válida');
  }

  const passwordValid = await bcrypt.compare(password, user.password);
  if (!passwordValid)
    throw new UnauthorizedException('Credenciales incorrectas');

  const payload = { id: user.id, account: user.account, role: user.role};
  const token = this.jwtService.sign(payload);
  const { password: _, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, token  };
}

async logout() {
  return { message: 'Sesión cerrada correctamente' };
}

}
