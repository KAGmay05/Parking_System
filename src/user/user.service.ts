import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    
    const hasshedPassword = await bcrypt.hash(createUserDto.password, 10); // Aquí deberías implementar el hashing de la contraseña
    
    return this.prisma.user.create({
      data: {
        name: createUserDto.name,
        email: createUserDto.email,
        password: hasshedPassword,
        account: createUserDto.account,
        phoneNumber: createUserDto.phoneNumber,
        role: createUserDto.role,
      },
      select: {
        id: true,
        name: true,
        account: true,
        email: true,
        phoneNumber: true,
        role: true,
      },
    });
  }

  findAll() {
    return this.prisma.user.findMany({
      where: {
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        account: true,
        email: true,
        phoneNumber: true,
        role: true,
      },
    });
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findFirst({
      where: {
        id, 
        isActive: true,
      },
      select: {
        id: true,
        name: true,
        account: true,
        email: true,
        phoneNumber: true,
        role: true,
      },
    });

    if(!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return user;

  }

  findAllIncludingInactive() {
  return this.prisma.user.findMany();
}


  async update(id: number, updateUserDto: UpdateUserDto) {
    const user = await this.prisma.user.findFirst({ where: {
       id,
     },
    });
    
    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    return this.prisma.user.update({
      where: { id },
      data: {
        name: updateUserDto.name,
        email: updateUserDto.email,
        phoneNumber: updateUserDto.phoneNumber,
      },
      select: {
        id: true,
        name: true,
        account: true,
        email: true,
        phoneNumber: true,
        role: true,
      },
    });
  }

  async remove(id: number) {
    const user = await this.prisma.user.findFirst({
      where:{
        id,
        isActive: true,
      },
    });

    if (!user)
      throw new NotFoundException('Usuario no encontrado');

    return this.prisma.user.update({
      where: {id},
      data: {
        isActive: false,
      },
    });
  }
  
  restore(id: number) {
  return this.prisma.user.update({
    where: { id },
    data: { isActive: true },
  });
}

}