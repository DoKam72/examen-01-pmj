import {Body, Controller, Post, Get, Param, Put, Delete} from '@nestjs/common';
import { CreateTiendaDto } from './dto/create-tienda.dto';
import { Tienda } from './models/tienda';
import { TiendasService } from './tiendas.service';

@Controller('tiendas')
export class TiendasController {


    constructor(private tiendaService:TiendasService){

    }

    @Get()
    getAll():Tienda[]{
        return this.tiendaService.getAllTiendas();
    }

    @Get(':id')
    getOne(@Param('id') id:number):Tienda{
        return this.tiendaService.getTiendaById(id);
    }

    @Post()
    create(@Body() nuevoTienda:CreateTiendaDto):Tienda{
        return this.tiendaService.createTienda(nuevoTienda);
    }

    @Put(':id')
    update(@Param('id') id:number, @Body() tiendaActualizada:CreateTiendaDto):Tienda{
        return this.tiendaService.updateTienda(id,tiendaActualizada);
    }

    @Delete(':id')
    delete(@Param('id') id:number):void{
        this.tiendaService.deleteTienda(id);
    }

}