import { Injectable } from '@nestjs/common';
import { Tienda } from './models/tienda';
import { CreateTiendaDto } from './dto/create-tienda.dto';

@Injectable()
export class TiendasService {
    private tiendas:Tienda[]=[];
    private idContador:number=1;

    createTienda(nuevoTienda:CreateTiendaDto):Tienda{
        const tienda:Tienda={
            id: this.idContador,
            nombre:nuevoTienda.nombre,
            direccion:nuevoTienda.direccion,
            telefono:nuevoTienda.telefono,
            ciudad:nuevoTienda.ciudad
        }

        this.tiendas.push(tienda);

        this.idContador+=1;

        return tienda;

    }
    getAllTiendas():Tienda[]{
        return this.tiendas;
    }

    getTiendaById(id:number):Tienda{
        return this.tiendas.find((tienda)=>tienda.id==id)!;
    }

    updateTienda(id:number, tienda:CreateTiendaDto):Tienda{
        const tiendaUpdate = this.getTiendaById(id);
        if(tiendaUpdate){
            tiendaUpdate.nombre=tienda.nombre;
            tiendaUpdate.direccion=tienda.direccion;
            tiendaUpdate.telefono=tienda.telefono;
            tiendaUpdate.ciudad=tienda.ciudad;
        }
        return tiendaUpdate;
    }

    deleteTienda(id:number):void{
        this.tiendas=this.tiendas.filter((tienda)=>tienda.id!=id);
    }
}
