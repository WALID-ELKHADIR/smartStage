import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';

@Injectable()
export class StagesService {
  constructor(private readonly prisma: PrismaService) {}

  // SELECT * FROM stages
  findAll() {
    return this.prisma.stage.findMany();
  }

  // SELECT * FROM stages WHERE id = ?
  findOne(id: number) {
    return this.prisma.stage.findUnique({ where: { id } });
  }

  // SELECT * FROM stages WHERE ville = ?
  findByVille(ville: string) {
    return this.prisma.stage.findMany({ where: { ville } });
  }

  // INSERT INTO stages (...) VALUES (...)
  create(data: CreateStageDto) {
    return this.prisma.stage.create({ data });
  }

  // UPDATE stages SET ... WHERE id = ?
  update(id: number, data: UpdateStageDto) {
    return this.prisma.stage.update({ where: { id }, data });
  }

  // DELETE FROM stages WHERE id = ?
  remove(id: number) {
    return this.prisma.stage.delete({ where: { id } });
  }
}
