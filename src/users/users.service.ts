import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

    async findAll() {
            return {
                users: []
            };
    }

    async create() {
        return{
            message: 'usuario creado'
        };
    }

    async update() {
        return {
            message: 'usuario actualizado'
        };
    }

    async delete() {
        return {
            message: 'usuario eliminado'
        };
    }


}