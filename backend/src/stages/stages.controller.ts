import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { StagesService } from './stages.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';

@Controller('stages')
export class StagesController {
  constructor(private readonly service: StagesService) {}

  // GET /stages
  @Get()
  findAll() {
    return this.service.findAll();
  }

  // GET /stages/ville/:ville
  @Get('ville/:ville')
  findByVille(@Param('ville') ville: string) {
    return this.service.findByVille(ville);
  }

  // GET /stages/:id
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const stage = await this.service.findOne(id);
    if (!stage) throw new NotFoundException(`Offre ${id} introuvable`);
    return stage;
  }

  // POST /stages
  @Post()
  create(@Body() data: CreateStageDto) {
    return this.service.create(data);
  }

  // PATCH /stages/:id
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateStageDto,
  ) {
    const stage = await this.service.findOne(id);
    if (!stage) throw new NotFoundException(`Offre ${id} introuvable`);
    return this.service.update(id, data);
  }

  // DELETE /stages/:id
  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    const stage = await this.service.findOne(id);
    if (!stage) throw new NotFoundException(`Offre ${id} introuvable`);
    return this.service.remove(id);
  }
}
